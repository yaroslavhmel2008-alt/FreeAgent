import { Request, Response } from 'express';
import { IUserService } from "../domain/user/user.service.interface";

class UserController {
    constructor(private userService: IUserService) {}

    // Отримання поточного юзера (для фронтенду)
    async getMe(req: Request, res: Response) {
        try {
            const userId = req.user.id;
            const user = await this.userService.findById(userId);
            if (!user) return res.status(404).json({ success: false, message: "User not found" });
            return res.json({ success: true, data: user });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: "Server error" });
        }
    }

    async create(req: Request, res: Response) {
        try {
            const user = await this.userService.register(req.body);
            return res.status(201).json({ data: user, success: true });
        } catch (error: any) {
            return res.status(400).json({ success: false, message: error.message });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const payload = await this.userService.login(req.body);
            return res.status(200).json({ data: payload, success: true });
        } catch (error: any) {
            return res.status(401).json({ success: false, message: error.message });
        }
    }

    async getProfile(req: Request, res: Response) {
        try {
            const getUser = await this.userService.getProfile(req.user.id);
            return res.status(200).json({ data: getUser, success: true });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async updateProfile(req: Request, res: Response) {
        try {
            const updated = await this.userService.update(req.user.id, req.body);
            return res.status(200).json({ data: updated, success: true });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async deleteProfile(req: Request, res: Response) {
        try {
            await this.userService.deleteUser(req.user.id);
            return res.status(200).json({ success: true, message: "User deleted" });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async topUpBalance(req: Request, res: Response) {
        try {
            const { amount } = req.body;
            if (!amount || typeof amount !== 'number' || amount <= 0) {
                return res.status(400).json({ success: false, message: "Сума має бути більше 0." });
            }
            const updatedUser = await this.userService.topUpBalance(req.user.id, amount);
            return res.status(200).json({ success: true, data: updatedUser });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    async refresh(req: Request, res: Response) {
        try {
            const result = await this.userService.refresh(req.body.refreshToken);
            return res.status(200).json({ success: true, data: result });
        } catch (error: any) {
            return res.status(401).json({ success: false, message: error.message });
        }
    }

    async logout(req: Request, res: Response) {
        try {
            await this.userService.logout(req.body.refreshToken);
            return res.status(200).json({ success: true, message: 'Вихід успішний' });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }
}

export default UserController;