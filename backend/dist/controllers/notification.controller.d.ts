import { Request, Response } from 'express';
import { INotificationService } from "../domain/notification/notification.service.interface";
declare class NotificationController {
    private notificationService;
    constructor(notificationService: INotificationService);
    getUserNotifications(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    readNotification(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
export default NotificationController;
//# sourceMappingURL=notification.controller.d.ts.map