"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationValidator = void 0;
class NotificationValidator {
    validateCreate(data) {
        if (!data.userId)
            throw new Error("ID користувача є обов'язковим");
        if (!data.message || data.message.trim() === "")
            throw new Error("Повідомлення не може бути порожнім");
    }
    validateId(id) {
        if (!id)
            throw new Error("ID є обов'язковим");
    }
}
exports.NotificationValidator = NotificationValidator;
//# sourceMappingURL=notification.validator.js.map