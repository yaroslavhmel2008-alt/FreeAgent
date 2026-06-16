"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(name, _email, _phoneNumber, _password, id, lastname, position, rating, level, minRating, balance, bankAccount) {
        this.name = name;
        this._email = _email;
        this._phoneNumber = _phoneNumber;
        this._password = _password;
        this.lastname = lastname;
        this.position = position;
        this.level = level;
        this.minRating = minRating;
        this.balance = balance;
        this.bankAccount = bankAccount;
        this.id = id;
        this.rating = rating;
    }
    get email() {
        return this._email;
    }
    get phoneNumber() {
        return this._phoneNumber;
    }
    get password() {
        return this._password;
    }
}
exports.User = User;
//# sourceMappingURL=user.entity.js.map