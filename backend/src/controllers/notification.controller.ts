import { Request, Response } from 'express';
import { INotificationService } from "../domain/notification/notification.service.interface";

class NotificationController {
    constructor(private notificationService: INotificationService) {}

    async getUserNotifications(req: Request, res: Response) {
        try {
            const userId = req.user.id;
            const notifications = await this.notificationService.getUserNotifications(userId);

            return res.status(200).json({
                success: true,
                data: notifications,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async readNotification(req: Request, res: Response) {
        try {
            const id = String(req.params.id);
            const notification = await this.notificationService.readNotification(id);

            return res.status(200).json({
                success: true,
                data: notification,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

export default NotificationController;