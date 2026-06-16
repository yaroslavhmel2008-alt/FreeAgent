"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const notification_entity_1 = require("../domain/notification/notification.entity");
class NotificationService {
    constructor(notificationRepository, notificationValidator) {
        this.notificationRepository = notificationRepository;
        this.notificationValidator = notificationValidator;
    }
    async sendNotification(userId, message) {
        this.notificationValidator.validateCreate({ userId, message });
        const newNotification = new notification_entity_1.Notification(userId, message);
        return await this.notificationRepository.create(newNotification);
    }
    async getUserNotifications(userId) {
        this.notificationValidator.validateId(userId);
        return await this.notificationRepository.findByUserId(userId);
    }
    async readNotification(id) {
        this.notificationValidator.validateId(id);
        return await this.notificationRepository.markAsRead(id);
    }
}
exports.NotificationService = NotificationService;
//# sourceMappingURL=notification.service.js.map