import {User} from "../domain/user/user.entity";
import {IUser} from "../domain/user/user.interface";
import { IUserValidator } from "../domain/user/user.validator.interface";

export class UserValidator implements IUserValidator {
    async validateCreate(data: IUser) {
        if (typeof data.name !== "string" || data.name.trim() === "") {
            throw new Error("Name is required");
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\+?[0-9]{10,14}$/;
        
        if (!data.email && !data.phoneNumber) {
            throw new Error("Email or phone number is required");
        }
        
        if (data.email && !emailRegex.test(data.email)) {
            throw new Error("Invalid email address");
        }
        if (data.phoneNumber && !phoneRegex.test(data.phoneNumber)) {
                throw new Error("Invalid phone number");
        }
        
        if (typeof data.password !== "string" || data.password.trim().length < 6) {
            throw new Error("Password is required");
        }
    }
    
    async validateLogin(data: User) {
        if (!data.email && !data.phoneNumber) {
            throw new Error("Email address or phone number is required");
        }
        
        if (typeof data.password !== "string" || data.password.trim().length === 0) {
            throw new Error("Password required");
        }
    }

    async validateId(id: string) {
        if(!id || typeof id !== "string" || id.trim() === "") {
            throw new Error("Некоректний ID. Очікується рядок (UUID).");
        }
    }

    async validateUpdate(data: Partial<IUser>) {

        if (!data || Object.keys(data).length === 0) {
            throw new Error("No data provided for update");
        }

        if (data.name !== undefined) {
            if (typeof data.name !== "string" || data.name.trim().length === 0) {
                throw new Error("Name is required");
            }
        }

        if (data.email !== undefined){
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (typeof data.email !== "string" || !emailRegex.test(data.email)) {
                throw new Error("Invalid email address");
            }
        }

        if (data.phoneNumber !== undefined){
            const phoneRegex = /^\+?[0-9]{10,14}$/;
            if (!phoneRegex.test(data.phoneNumber)) {
                throw new Error("Invalid phone number");
            }
        }

        if (data.password !== undefined){
            if(typeof data.password !== "string" || data.password.trim().length < 6){
                throw new Error("Password is required");
            }
        }
    }
}