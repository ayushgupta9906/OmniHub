package com.omnihub.auth.kafka;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * User event for Kafka messaging.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserEvent {

    private String eventId;
    private String eventType; // user.registered, user.logged_in, user.logged_out
    private LocalDateTime timestamp;
    private String source;
    private UserEventPayload payload;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class UserEventPayload {
        private String userId;
        private String email;
        private String name;
    }

    public static UserEvent createRegisteredEvent(UUID userId, String email, String name) {
        return UserEvent.builder()
                .eventId(UUID.randomUUID().toString())
                .eventType("user.registered")
                .timestamp(LocalDateTime.now())
                .source("auth-service")
                .payload(UserEventPayload.builder()
                        .userId(userId.toString())
                        .email(email)
                        .name(name)
                        .build())
                .build();
    }

    public static UserEvent createLoggedInEvent(UUID userId, String email) {
        return UserEvent.builder()
                .eventId(UUID.randomUUID().toString())
                .eventType("user.logged_in")
                .timestamp(LocalDateTime.now())
                .source("auth-service")
                .payload(UserEventPayload.builder()
                        .userId(userId.toString())
                        .email(email)
                        .build())
                .build();
    }

    public static UserEvent createLoggedOutEvent(UUID userId, String email) {
        return UserEvent.builder()
                .eventId(UUID.randomUUID().toString())
                .eventType("user.logged_out")
                .timestamp(LocalDateTime.now())
                .source("auth-service")
                .payload(UserEventPayload.builder()
                        .userId(userId.toString())
                        .email(email)
                        .build())
                .build();
    }
}
