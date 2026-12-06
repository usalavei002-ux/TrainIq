export const USER_ROLES = ["coach", "athlete"] as const;

export type UserRoles = typeof USER_ROLES[number];

export type UserRolesList = UserRoles[]