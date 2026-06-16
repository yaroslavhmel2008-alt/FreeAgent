import { INotification } from "./notification.interface";

export interface INotificationService {
    sendNotification(userId: string, message: string): Promise<INotification>;
    getUserNotifications(userId: string): Promise<INotification[]>;
    readNotification(id: string): Promise<INotification>;
}