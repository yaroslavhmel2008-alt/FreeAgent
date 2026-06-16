import { INotificationService } from "../domain/notification/notification.service.interface";
import { INotificationRepository } from "../domain/notification/notification.repository.interface";
import { INotificationValidator } from "../domain/notification/notification.validator.interface";
export declare class NotificationService implements INotificationService {
    private readonly notificationRepository;
    private readonly notificationValidator;
    constructor(notificationRepository: INotificationRepository, notificationValidator: INotificationValidator);
    sendNotification(userId: string, message: string): Promise<import("../domain/notification/notification.interface").INotification>;
    getUserNotifications(userId: string): Promise<import("../domain/notification/notification.interface").INotification[]>;
    readNotification(id: string): Promise<import("../domain/notification/notification.interface").INotification>;
}
//# sourceMappingURL=notification.service.d.ts.map