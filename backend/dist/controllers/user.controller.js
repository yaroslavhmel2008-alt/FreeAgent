"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserController {
    constructor(userService) {
        this.userService = userService;
    }
    // Отримання поточного юзера (для фронтенду)
    async getMe(req, res) {
        try {
            const userId = req.user.id;
            const user = await this.userService.findById(userId);
            if (!user)
                return res.status(404).json({ success: false, message: "User not found" });
            return res.json({ success: true, data: user });
        }
        catch (error) {
            return res.status(500).json({ success: false, message: "Server error" });
        }
    }
    async create(req, res) {
        try {
            const user = await this.userService.register(req.body);
            return res.status(201).json({ data: user, success: true });
        }
        catch (error) {
            return res.status(400).json({ success: false, message: error.message });
        }
    }
    async login(req, res) {
        try {
            const payload = await this.userService.login(req.body);
            return res.status(200).json({ data: payload, success: true });
        }
        catch (error) {
            return res.status(401).json({ success: false, message: error.message });
        }
    }
    async getProfile(req, res) {
        try {
            const getUser = await this.userService.getProfile(req.user.id);
            return res.status(200).json({ data: getUser, success: true });
        }
        catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }
    async updateProfile(req, res) {
        try {
            const updated = await this.userService.update(req.user.id, req.body);
            return res.status(200).json({ data: updated, success: true });
        }
        catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }
    async deleteProfile(req, res) {
        try {
            await this.userService.deleteUser(req.user.id);
            return res.status(200).json({ success: true, message: "User deleted" });
        }
        catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }
    async topUpBalance(req, res) {
        try {
            const { amount } = req.body;
            if (!amount || typeof amount !== 'number' || amount <= 0) {
                return res.status(400).json({ success: false, message: "Сума має бути більше 0." });
            }
            const updatedUser = await this.userService.topUpBalance(req.user.id, amount);
            return res.status(200).json({ success: true, data: updatedUser });
        }
        catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }
    async refresh(req, res) {
        try {
            const result = await this.userService.refresh(req.body.refreshToken);
            return res.status(200).json({ success: true, data: result });
        }
        catch (error) {
            return res.status(401).json({ success: false, message: error.message });
        }
    }
    async logout(req, res) {
        try {
            await this.userService.logout(req.body.refreshToken);
            return res.status(200).json({ success: true, message: 'Вихід успішний' });
        }
        catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }
}
exports.default = UserController;
//# sourceMappingURL=user.controller.js.map