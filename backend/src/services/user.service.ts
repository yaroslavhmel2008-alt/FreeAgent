import { User } from "../domain/user/user.entity";
import { IUser } from "../domain/user/user.interface";
import { IUserService } from "../domain/user/user.service.interface";
import { IUserValidator } from "../domain/user/user.validator.interface";
import { IJwtHelper } from "../helpers/jwt.helper.interface";
import { IPasswordHelper } from "../helpers/password.helper.interface";
import { IUserRepository } from "../domain/user/user.repository.interface";
import { IRefreshTokenRepository } from "../domain/auth/refresh_token.repository.interface";

export class UserService implements IUserService {
    constructor(
        private userRepository: IUserRepository,
        private userValidator: IUserValidator,
        private passwordHelper: IPasswordHelper,
        private jwtHelper: IJwtHelper,
        private refreshTokenRepository: IRefreshTokenRepository,
    ) {}

    // Цей метод виправляв помилку TS2420
    async findById(id: string): Promise<IUser | null> {
        return await this.userRepository.findById(id);
    }

    async register(data: IUser) {
        if (data.phoneNumber) {
            data.phoneNumber = String(data.phoneNumber).replace(/\s+/g, "");
        }
        await this.userValidator.validateCreate(data);

        const existingUser = await this.userRepository.findByEmail(String(data.email));
        if (existingUser) {
            throw new Error("Гравець з такою поштою вже існує");
        }

        const hashedPassword = await this.passwordHelper.hash(data.password!);

        const newUser = new User(
            data.name,
            String(data.email),
            data.phoneNumber ? String(data.phoneNumber) : undefined,
            hashedPassword,
        );

        return await this.userRepository.create(newUser);
    }

    async login(data: IUser) {
        await this.userValidator.validateLogin(data as any);

        let userInDb: any;
        if (data.email) {
            userInDb = await this.userRepository.findByEmail(String(data.email));
        } else if (data.phoneNumber) {
            const phone = String(data.phoneNumber).replace(/\s+/g, '');
            userInDb = await this.userRepository.findByPhone(phone);
        }

        if (!userInDb) throw new Error('Невірні облікові дані');

        const isPasswordCorrect = await this.passwordHelper.comparePassword(
            String(data.password),
            userInDb.password
        );
        if (!isPasswordCorrect) throw new Error('Невірні облікові дані');

        const userId = userInDb.id;
        if (!userId) throw new Error('Обліковий запис не містить ідентифікатора');

        const accessToken = this.jwtHelper.signAccessToken({ sub: String(userId), role: userInDb.role });
        const refreshToken = this.jwtHelper.signRefreshToken({ sub: String(userId), role: userInDb.role });

        await this.refreshTokenRepository.create(String(userId), refreshToken);

        const { password: _omit, ...user } = userInDb;
        return { accessToken, refreshToken, user };
    }

    async refresh(refreshToken: string) {
        const tokenInDb = await this.refreshTokenRepository.findByToken(refreshToken);
        if (!tokenInDb) throw new Error('Refresh token невалідний або прострочений');

        const payload = this.jwtHelper.verifyRefreshToken(refreshToken);
        const accessToken = this.jwtHelper.signAccessToken({ sub: payload.sub });

        return { accessToken };
    }

    async logout(refreshToken: string) {
        await this.refreshTokenRepository.deleteByToken(refreshToken);
    }

    async update(id: string, data: Partial<IUser>) {
        if (data.phoneNumber) {
            data.phoneNumber = String(data.phoneNumber).replace(/\s+/g, '');
        }

        await this.userValidator.validateUpdate(data);

        const userInDb = await this.userRepository.findById(id);
        if (!userInDb) {
            throw new Error('Користувача не існує');
        }

        let currentPassword = userInDb.password;
        if (data.password) {
            currentPassword = await this.passwordHelper.hash(data.password);
        }

        const newUser = new User(
            data.name || userInDb.name,
            data.email || userInDb.email,
            data.phoneNumber || userInDb.phoneNumber,
            currentPassword
        );

        return await this.userRepository.updateUser(id, newUser);
    }

    async getProfile(id: string) {
        await this.userValidator.validateId(id);
        const userInDb = await this.userRepository.findById(id);

        if (!userInDb) {
            throw new Error('Користувача не знайдено');
        }

        const { password, ...safeProfile } = userInDb;
        return safeProfile;
    }

    async deleteUser(id: string) {
        const userInDb = await this.userRepository.findById(id);
        if (!userInDb) {
            throw new Error('Користувача не існує');
        }

        await this.userRepository.deleteUser(id);
        return userInDb;
    }

    async topUpBalance(id: string, amount: number) {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new Error('Користувача не знайдено');
        }

        const currentBalance = typeof user.balance === 'string' ? parseFloat(user.balance) : (user.balance || 0);
        const newBalance = currentBalance + amount;

        return await this.userRepository.updateBalance(id, newBalance);
    }
}