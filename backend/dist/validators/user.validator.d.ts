import { User } from "../domain/user/user.entity";
import { IUser } from "../domain/user/user.interface";
import { IUserValidator } from "../domain/user/user.validator.interface";
export declare class UserValidator implements IUserValidator {
    validateCreate(data: IUser): Promise<void>;
    validateLogin(data: User): Promise<void>;
    validateId(id: string): Promise<void>;
    validateUpdate(data: Partial<IUser>): Promise<void>;
}
//# sourceMappingURL=user.validator.d.ts.map