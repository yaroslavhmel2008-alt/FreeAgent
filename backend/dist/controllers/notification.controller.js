"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class NotificationController {
    constructor(notificationService) {
        this.notificationService = notificationService;
    }
    async getUserNotifications(req, res) {
        try {
            const userId = req.user.id;
            const notifications = await this.notificationService.getUserNotifications(userId);
            return res.status(200).json({
                success: true,
                data: notifications,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async readNotification(req, res) {
        try {
            const id = String(req.params.id);
            const notification = await this.notificationService.readNotification(id);
            return res.status(200).json({
                success: true,
                data: notification,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}
exports.default = NotificationController;
//# sourceMappingURL=notification.controller.js.map