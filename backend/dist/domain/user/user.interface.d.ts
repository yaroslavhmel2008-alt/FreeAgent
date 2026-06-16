import { PlayerPosition } from "../enums/player-position.enum";
import { UserLevel } from "../enums/user-level.enum";
export interface IUser {
    name: string;
    password: string;
    email?: string;
    phoneNumber?: string;
    readonly id?: string;
    position?: PlayerPosition;
    readonly rating?: number;
    lastname?: string;
    level?: UserLevel;
    minRating?: number;
    balance?: number;
    bankAccount?: string;
}
//# sourceMappingURL=user.interface.d.ts.map