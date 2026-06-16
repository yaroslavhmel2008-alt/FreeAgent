"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerNotificationModule = registerNotificationModule;
const container_1 = require("../container");
const types_1 = require("../../types");
const notification_repository_1 = require("../../repositories/notification.repository");
const notification_validator_1 = require("../../validators/notification.validator");
const notification_service_1 = require("../../services/notification.service");
const notification_controller_1 = __importDefault(require("../../controllers/notification.controller"));
function registerNotificationModule() {
    container_1.container.singleton(types_1.TYPES.NotificationRepository, () => new notification_repository_1.NotificationRepository());
    container_1.container.singleton(types_1.TYPES.NotificationValidator, () => new notification_validator_1.NotificationValidator());
    container_1.container.singleton(types_1.TYPES.NotificationService, () => new notification_service_1.NotificationService(container_1.container.get(types_1.TYPES.NotificationRepository), container_1.container.get(types_1.TYPES.NotificationValidator)));
    container_1.container.singleton(types_1.TYPES.NotificationController, () => new notification_controller_1.default(container_1.container.get(types_1.TYPES.NotificationService)));
}
//# sourceMappingURL=notification.module.js.map