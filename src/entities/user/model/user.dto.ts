import { UserRoles } from "./user.roles";

export type CreateUserDTO = {
    first_name: string;
    last_name: string;
    email: string;
    password_hash: string;
    role: UserRoles;
};