import { IUser } from "./user.interface";
export interface IUserService {
    findById(id: string): Promise<IUser | null>;
    register(data: any): Promise<any>;
    login(data: any): Promise<any>;
    getProfile(userId: string): Promise<any>;
    update(userId: string, data: any): Promise<any>;
    deleteUser(userId: string): Promise<any>;
    topUpBalance(id: string, amount: number): Promise<any>;
    refresh(refreshToken: string): Promise<{
        accessToken: string;
    }>;
    logout(refreshToken: string): Promise<void>;
    topUpBalance(id: string, amount: number): Promise<any>;
}
//# sourceMappingURL=user.service.interface.d.ts.map