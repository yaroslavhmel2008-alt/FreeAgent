import { IUser } from "../domain/user/user.interface";
import { IUserService } from "../domain/user/user.service.interface";
import { IUserValidator } from "../domain/user/user.validator.interface";
import { IJwtHelper } from "../helpers/jwt.helper.interface";
import { IPasswordHelper } from "../helpers/password.helper.interface";
import { IUserRepository } from "../domain/user/user.repository.interface";
import { IRefreshTokenRepository } from "../domain/auth/refresh_token.repository.interface";
export declare class UserService implements IUserService {
    private userRepository;
    private userValidator;
    private passwordHelper;
    private jwtHelper;
    private refreshTokenRepository;
    constructor(userRepository: IUserRepository, userValidator: IUserValidator, passwordHelper: IPasswordHelper, jwtHelper: IJwtHelper, refreshTokenRepository: IRefreshTokenRepository);
    findById(id: string): Promise<IUser | null>;
    register(data: IUser): Promise<any>;
    login(data: IUser): Promise<{
        accessToken: string;
        refreshToken: string;
        user: any;
    }>;
    refresh(refreshToken: string): Promise<{
        accessToken: string;
    }>;
    logout(refreshToken: string): Promise<void>;
    update(id: string, data: Partial<IUser>): Promise<any>;
    getProfile(id: string): Promise<any>;
    deleteUser(id: string): Promise<any>;
    topUpBalance(id: string, amount: number): Promise<any>;
}
//# sourceMappingURL=user.service.d.ts.map