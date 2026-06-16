import { container } from "../container";
import { TYPES } from "../../types";
import { NotificationRepository } from "../../repositories/notification.repository";
import { NotificationValidator } from "../../validators/notification.validator";
import { NotificationService } from "../../services/notification.service";
import NotificationController from "../../controllers/notification.controller";

export function registerNotificationModule() {
    container.singleton(TYPES.NotificationRepository,
        () => new NotificationRepository()
    );

    container.singleton(TYPES.NotificationValidator,
        () => new NotificationValidator()
    );

    container.singleton(TYPES.NotificationService, () => new NotificationService(
        container.get(TYPES.NotificationRepository),
        container.get(TYPES.NotificationValidator),
    ));

    container.singleton(TYPES.NotificationController, () => new NotificationController(
        container.get(TYPES.NotificationService),
    ));
}