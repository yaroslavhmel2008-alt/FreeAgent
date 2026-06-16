import { INotification } from "./notification.interface";
export interface INotificationRepository {
    create(notification: INotification): Promise<INotification>;
    findByUserId(userId: string): Promise<INotification[]>;
    markAsRead(id: string): Promise<INotification>;
}
//# sourceMappingURL=notification.repository.interface.d.ts.map