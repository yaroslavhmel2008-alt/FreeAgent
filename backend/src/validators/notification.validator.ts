import { INotificationValidator } from "../domain/notification/notification.validator.interface";
import { INotification } from "../domain/notification/notification.interface";

export class NotificationValidator implements INotificationValidator {
    validateCreate(data: Partial<INotification>): void {
        if (!data.userId) throw new Error("ID користувача є обов'язковим");
        if (!data.message || data.message.trim() === "") throw new Error("Повідомлення не може бути порожнім");
    }

    validateId(id: string): void {
        if (!id) throw new Error("ID є обов'язковим");
    }
}