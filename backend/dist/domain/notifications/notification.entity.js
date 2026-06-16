"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Notification = void 0;
class Notification {
    constructor(userId, message, isRead = false, id) {
        this.userId = userId;
        this.message = message;
        this.isRead = isRead;
        this.id = id;
    }
}
exports.Notification = Notification;
//# sourceMappingURL=notification.entity.js.map