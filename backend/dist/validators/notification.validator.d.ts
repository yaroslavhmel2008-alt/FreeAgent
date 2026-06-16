import { INotificationValidator } from "../domain/notification/notification.validator.interface";
import { INotification } from "../domain/notification/notification.interface";
export declare class NotificationValidator implements INotificationValidator {
    validateCreate(data: Partial<INotification>): void;
    validateId(id: string): void;
}
//# sourceMappingURL=notification.validator.d.ts.map