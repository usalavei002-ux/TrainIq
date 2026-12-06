export type CreateEmailVerificationCode = {
    userId: string;
    email: string;
    codeHash: string;
    expiresAt: Date;
};


// export type DbEmailVerificationCode = {
//     id: string;
//     userId: string;
//     email: string;
//     codeHash: string;
//     expiresAt: Date;
//     createdAt: Date;
// };