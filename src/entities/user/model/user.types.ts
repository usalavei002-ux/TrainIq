import { UserRoles } from "./user.roles";

export type User = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    passwordHash: string | null;
    roles: UserRoles[];
};

export type UserForProfile = {
    firstName: string;
    lastName: string;
    email: string;
    imageUrl: string,
}

export type UserCreateData = Omit<User, "id">;

export type OAuthUserData = {
    email: string,
    name: string | null,
    imageUrl: string | null
}

export type CreateOAuthUser = Omit<User, 'id'> & {
    imageUrl: string | null,
}

