package com.omnihub.user.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Organization Member entity for user-organization relationship.
 */
@Entity
@Table(name = "organization_members", uniqueConstraints = @UniqueConstraint(columnNames = { "organization_id",
                "user_id" }), indexes = {
                                @Index(name = "idx_org_member", columnList = "organization_id,user_id")
                })
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrganizationMember {

        @Id
        @GeneratedValue(strategy = GenerationType.UUID)
        private UUID id;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "organization_id", nullable = false)
        private Organization organization;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "user_id", nullable = false)
        private User user;

        @Enumerated(EnumType.STRING)
        @Column(nullable = false, length = 50)
        private Role role;

        @CreationTimestamp
        @Column(name = "joined_at", nullable = false, updatable = false)
        private LocalDateTime joinedAt;
}
