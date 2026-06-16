import { PlayerPosition } from "../enums/player-position.enum";
import { UserLevel } from "../enums/user-level.enum";
import { IUser } from "./user.interface";
export declare class User implements IUser {
    name: string;
    private _email;
    private _phoneNumber;
    private _password;
    lastname?: string | undefined;
    position?: PlayerPosition | undefined;
    level?: UserLevel | undefined;
    minRating?: number | undefined;
    balance?: number | undefined;
    bankAccount?: string | undefined;
    readonly id?: string;
    readonly rating?: number;
    constructor(name: string, _email: string, _phoneNumber: string | undefined, _password: string, id?: string, lastname?: string | undefined, position?: PlayerPosition | undefined, rating?: number, level?: UserLevel | undefined, minRating?: number | undefined, balance?: number | undefined, bankAccount?: string | undefined);
    get email(): string;
    get phoneNumber(): string | undefined;
    get password(): string;
}
//# sourceMappingURL=user.entity.d.ts.map