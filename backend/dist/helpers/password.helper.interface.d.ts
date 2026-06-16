export interface IPasswordHelper {
    hash(password: string): Promise<string>;
    comparePassword(plainPassword: string, hashedPassword: string): Promise<boolean>;
}
//# sourceMappingURL=password.helper.interface.d.ts.map