package com.omnihub.user.entity;

/**
 * Role enum for RBAC (Role-Based Access Control).
 */
public enum Role {
    OWNER, // Full control over organization
    ADMIN, // Administrative privileges
    MEMBER, // Regular member access
    VIEWER // Read-only access
}
