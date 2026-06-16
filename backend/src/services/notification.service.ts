import { INotificationService } from "../domain/notification/notification.service.interface";
import { INotificationRepository } from "../domain/notification/notification.repository.interface";
import { INotificationValidator } from "../domain/notification/notification.validator.interface";
import { Notification } from "../domain/notification/notification.entity";

export class NotificationService implements INotificationService {
    constructor(
        private readonly notificationRepository: INotificationRepository,
        private readonly notificationValidator: INotificationValidator
    ) {}

    async sendNotification(userId: string, message: string) {
        this.notificationValidator.validateCreate({ userId, message });

        const newNotification = new Notification(userId, message);
        
        return await this.notificationRepository.create(newNotification);
    }

    async getUserNotifications(userId: string) {
        this.notificationValidator.validateId(userId);
        return await this.notificationRepository.findByUserId(userId);
    }

    async readNotification(id: string) {
        this.notificationValidator.validateId(id);
        return await this.notificationRepository.markAsRead(id);
    }
}