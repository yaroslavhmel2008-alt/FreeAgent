import { User } from "./user.entity";
import { IUser } from "./user.interface";
export interface IUserValidator {
    validateCreate(data: IUser): Promise<void>;
    validateLogin(data: User): Promise<void>;
    validateId(id: string): Promise<void>;
    validateUpdate(data: Partial<IUser>): Promise<void>;
}
//# sourceMappingURL=user.validator.interface.d.ts.map