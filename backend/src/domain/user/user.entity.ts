import { PlayerPosition } from "../enums/player-position.enum";
import { UserLevel } from "../enums/user-level.enum";
import { IUser } from "./user.interface";

export class User implements IUser {
    readonly id?: string;
    readonly rating?: number;

    constructor(
        public name: string,
        private _email: string,
        private _phoneNumber: string | undefined,
        private _password: string,
        id?: string,
        public lastname?: string,
        public position?: PlayerPosition,
        rating?: number,
        public level?: UserLevel,
        public minRating?: number,
        public balance?: number,
        public bankAccount?: string
    ) {
        this.id = id;
        this.rating = rating;
    }

    get email(): string {
        return this._email;
    }

    get phoneNumber(): string | undefined {
        return this._phoneNumber;
    }

    get password(): string {
        return this._password;
    }
}
