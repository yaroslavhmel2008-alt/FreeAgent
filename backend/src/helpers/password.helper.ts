import * as bcrypt from 'bcrypt';
import { IPasswordHelper } from './password.helper.interface';

export class PasswordHelper implements IPasswordHelper {
    async hash(password: string): Promise<string> {
        return await bcrypt.hash(password, 12);
    }
    
    async comparePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
}
