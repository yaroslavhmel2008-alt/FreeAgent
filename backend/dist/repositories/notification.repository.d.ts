import { INotification } from "../domain/notification/notification.interface";
import { INotificationRepository } from "../domain/notification/notification.repository.interface";
export declare class NotificationRepository implements INotificationRepository {
    create(notification: INotification): Promise<INotification>;
    findByUserId(userId: string): Promise<INotification[]>;
    markAsRead(id: string): Promise<INotification>;
}
//# sourceMappingURL=notification.repository.d.ts.map