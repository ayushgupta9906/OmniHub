package com.omnihub.auth.service;

import at.favre.lib.crypto.bcrypt.BCrypt;
import com.omnihub.auth.dto.AuthResponse;
import com.omnihub.auth.dto.LoginRequest;
import com.omnihub.auth.dto.RefreshTokenRequest;
import com.omnihub.auth.dto.RegisterRequest;
import com.omnihub.auth.entity.RefreshToken;
import com.omnihub.auth.entity.User;
import com.omnihub.auth.kafka.UserEvent;
import com.omnihub.auth.kafka.UserEventProducer;
import com.omnihub.auth.repository.RefreshTokenRepository;
import com.omnihub.auth.repository.UserRepository;
import com.omnihub.auth.util.JwtTokenProvider;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

/**
 * Authentication Service.
 * Handles user registration, login, token refresh, and logout.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtTokenProvider jwtTokenProvider;
    private final UserEventProducer userEventProducer;
    private final RedisTemplate<String, String> redisTemplate;

    @Value("${jwt.refresh-expiration}")
    private Long refreshExpiration;

    private static final int BCRYPT_COST = 12;

    /**
     * Register a new user
     */
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        log.info("Registering new user: {}", request.getEmail());

        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        // Hash password
        String passwordHash = BCrypt.withDefaults()
                .hashToString(BCRYPT_COST, request.getPassword().toCharArray());

        // Create user
        User user = User.builder()
                .email(request.getEmail())
                .name(request.getName())
                .passwordHash(passwordHash)
                .isActive(true)
                .isEmailVerified(false)
                .build();

        user = userRepository.save(user);

        // Generate tokens
        String accessToken = jwtTokenProvider.generateAccessToken(user.getId(), user.getEmail(), user.getName());
        String refreshTokenString = jwtTokenProvider.generateRefreshToken(user.getId());

        // Save refresh token
        RefreshToken refreshToken = RefreshToken.builder()
                .user(user)
                .token(refreshTokenString)
                .expiresAt(LocalDateTime.now().plusSeconds(refreshExpiration / 1000))
                .isRevoked(false)
                .build();

        refreshTokenRepository.save(refreshToken);

        // Publish user registered event
        UserEvent event = UserEvent.createRegisteredEvent(user.getId(), user.getEmail(), user.getName());
        userEventProducer.publishUserEvent(event);

        log.info("User registered successfully: {}", user.getId());

        return buildAuthResponse(accessToken, refreshTokenString, user);
    }

    /**
     * Login user
     */
    @Transactional
    public AuthResponse login(LoginRequest request) {
        log.info("User login attempt: {}", request.getEmail());

        // Find user by email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        // Verify password
        BCrypt.Result result = BCrypt.verifyer()
                .verify(request.getPassword().toCharArray(), user.getPasswordHash());

        if (!result.verified) {
            throw new RuntimeException("Invalid email or password");
        }

        // Check if user is active
        if (!user.getIsActive()) {
            throw new RuntimeException("Account is deactivated");
        }

        // Generate tokens
        String accessToken = jwtTokenProvider.generateAccessToken(user.getId(), user.getEmail(), user.getName());
        String refreshTokenString = jwtTokenProvider.generateRefreshToken(user.getId());

        // Save refresh token
        RefreshToken refreshToken = RefreshToken.builder()
                .user(user)
                .token(refreshTokenString)
                .expiresAt(LocalDateTime.now().plusSeconds(refreshExpiration / 1000))
                .isRevoked(false)
                .build();

        refreshTokenRepository.save(refreshToken);

        // Publish user logged in event
        UserEvent event = UserEvent.createLoggedInEvent(user.getId(), user.getEmail());
        userEventProducer.publishUserEvent(event);

        log.info("User logged in successfully: {}", user.getId());

        return buildAuthResponse(accessToken, refreshTokenString, user);
    }

    /**
     * Refresh access token
     */
    @Transactional
    public AuthResponse refreshToken(RefreshTokenRequest request) {
        log.info("Refreshing access token");

        // Validate refresh token
        if (!jwtTokenProvider.validateToken(request.getRefreshToken())) {
            throw new RuntimeException("Invalid refresh token");
        }

        // Find refresh token in database
        RefreshToken refreshToken = refreshTokenRepository.findByToken(request.getRefreshToken())
                .orElseThrow(() -> new RuntimeException("Refresh token not found"));

        // Check if token is revoked or expired
        if (refreshToken.getIsRevoked()) {
            throw new RuntimeException("Refresh token has been revoked");
        }

        if (refreshToken.isExpired()) {
            throw new RuntimeException("Refresh token has expired");
        }

        // Get user
        User user = refreshToken.getUser();

        // Generate new access token
        String accessToken = jwtTokenProvider.generateAccessToken(user.getId(), user.getEmail(), user.getName());

        log.info("Access token refreshed for user: {}", user.getId());

        return buildAuthResponse(accessToken, request.getRefreshToken(), user);
    }

    /**
     * Logout user
     */
    @Transactional
    public void logout(String refreshTokenString) {
        log.info("User logout");

        // Find and revoke refresh token
        refreshTokenRepository.findByToken(refreshTokenString)
                .ifPresent(refreshToken -> {
                    refreshToken.setIsRevoked(true);
                    refreshTokenRepository.save(refreshToken);

                    // Publish user logged out event
                    User user = refreshToken.getUser();
                    UserEvent event = UserEvent.createLoggedOutEvent(user.getId(), user.getEmail());
                    userEventProducer.publishUserEvent(event);

                    log.info("User logged out successfully: {}", user.getId());
                });
    }

    /**
     * Blacklist access token (store in Redis)
     */
    public void blacklistToken(String token) {
        try {
            Long expirationSeconds = jwtTokenProvider.getExpirationInSeconds();
            redisTemplate.opsForValue().set(
                    "blacklist:" + token,
                    "true",
                    expirationSeconds,
                    TimeUnit.SECONDS);
            log.info("Token blacklisted");
        } catch (Exception e) {
            log.error("Failed to blacklist token: {}", e.getMessage());
        }
    }

    /**
     * Build authentication response
     */
    private AuthResponse buildAuthResponse(String accessToken, String refreshToken, User user) {
        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(jwtTokenProvider.getExpirationInSeconds())
                .user(AuthResponse.UserInfo.builder()
                        .id(user.getId().toString())
                        .email(user.getEmail())
                        .name(user.getName())
                        .build())
                .build();
    }
}
