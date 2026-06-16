import { INotification } from "./notification.interface";

export interface INotificationValidator {
    validateCreate(data: Partial<INotification>): void;
    validateId(id: string): void;
}