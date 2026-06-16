"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const user_entity_1 = require("../domain/user/user.entity");
class UserService {
    constructor(userRepository, userValidator, passwordHelper, jwtHelper, refreshTokenRepository) {
        this.userRepository = userRepository;
        this.userValidator = userValidator;
        this.passwordHelper = passwordHelper;
        this.jwtHelper = jwtHelper;
        this.refreshTokenRepository = refreshTokenRepository;
    }
    // Цей метод виправляв помилку TS2420
    async findById(id) {
        return await this.userRepository.findById(id);
    }
    async register(data) {
        if (data.phoneNumber) {
            data.phoneNumber = String(data.phoneNumber).replace(/\s+/g, "");
        }
        await this.userValidator.validateCreate(data);
        const existingUser = await this.userRepository.findByEmail(String(data.email));
        if (existingUser) {
            throw new Error("Гравець з такою поштою вже існує");
        }
        const hashedPassword = await this.passwordHelper.hash(data.password);
        const newUser = new user_entity_1.User(data.name, String(data.email), data.phoneNumber ? String(data.phoneNumber) : undefined, hashedPassword);
        return await this.userRepository.create(newUser);
    }
    async login(data) {
        await this.userValidator.validateLogin(data);
        let userInDb;
        if (data.email) {
            userInDb = await this.userRepository.findByEmail(String(data.email));
        }
        else if (data.phoneNumber) {
            const phone = String(data.phoneNumber).replace(/\s+/g, '');
            userInDb = await this.userRepository.findByPhone(phone);
        }
        if (!userInDb)
            throw new Error('Невірні облікові дані');
        const isPasswordCorrect = await this.passwordHelper.comparePassword(String(data.password), userInDb.password);
        if (!isPasswordCorrect)
            throw new Error('Невірні облікові дані');
        const userId = userInDb.id;
        if (!userId)
            throw new Error('Обліковий запис не містить ідентифікатора');
        const accessToken = this.jwtHelper.signAccessToken({ sub: String(userId) });
        const refreshToken = this.jwtHelper.signRefreshToken({ sub: String(userId) });
        await this.refreshTokenRepository.create(String(userId), refreshToken);
        const { password: _omit, ...user } = userInDb;
        return { accessToken, refreshToken, user };
    }
    async refresh(refreshToken) {
        const tokenInDb = await this.refreshTokenRepository.findByToken(refreshToken);
        if (!tokenInDb)
            throw new Error('Refresh token невалідний або прострочений');
        const payload = this.jwtHelper.verifyRefreshToken(refreshToken);
        const accessToken = this.jwtHelper.signAccessToken({ sub: payload.sub });
        return { accessToken };
    }
    async logout(refreshToken) {
        await this.refreshTokenRepository.deleteByToken(refreshToken);
    }
    async update(id, data) {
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
        const newUser = new user_entity_1.User(data.name || userInDb.name, data.email || userInDb.email, data.phoneNumber || userInDb.phoneNumber, currentPassword);
        return await this.userRepository.updateUser(id, newUser);
    }
    async getProfile(id) {
        await this.userValidator.validateId(id);
        const userInDb = await this.userRepository.findById(id);
        if (!userInDb) {
            throw new Error('Користувача не знайдено');
        }
        const { password, ...safeProfile } = userInDb;
        return safeProfile;
    }
    async deleteUser(id) {
        const userInDb = await this.userRepository.findById(id);
        if (!userInDb) {
            throw new Error('Користувача не існує');
        }
        await this.userRepository.deleteUser(id);
        return userInDb;
    }
    async topUpBalance(id, amount) {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new Error('Користувача не знайдено');
        }
        const currentBalance = typeof user.balance === 'string' ? parseFloat(user.balance) : (user.balance || 0);
        const newBalance = currentBalance + amount;
        return await this.userRepository.updateBalance(id, newBalance);
    }
}
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map