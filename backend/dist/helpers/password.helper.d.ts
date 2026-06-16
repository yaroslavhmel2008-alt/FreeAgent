import { IPasswordHelper } from './password.helper.interface';
export declare class PasswordHelper implements IPasswordHelper {
    hash(password: string): Promise<string>;
    comparePassword(plainPassword: string, hashedPassword: string): Promise<boolean>;
}
//# sourceMappingURL=password.helper.d.ts.map