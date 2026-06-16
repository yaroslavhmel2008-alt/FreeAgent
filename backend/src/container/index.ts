import { container } from "./container";
import { TYPES } from "../types";
import { registerUserModule } from "./modules/user.module";
import { registerMatchModule } from "./modules/match.module";
import { registerPitchModule } from "./modules/pitch.module";
import { registerMatchPlayerModule } from "./modules/match_player.module";
import { registerReviewModule } from "./modules/review.module";
import { registerPaymentModule } from "./modules/payment.module";
import { registerQuestModule } from "./modules/quest.module";
import { registerQuestSubmissionModule } from "./modules/quest_submission.module";
import { registerNotificationModule } from "./modules/notification.module";
import { registerStoreModule } from "./modules/store.module";

// Імпорти без фігурних дужок (для export default)
import UserController from "../controllers/user.controller";
import MatchController from "../controllers/match.controller";
import PitchController from "../controllers/pitch.controller";
import MatchPlayerController from "../controllers/match_player.controller";
import ReviewController from "../controllers/review.controller";
import {PaymentController} from "../controllers/payment.controller";
import QuestController from "../controllers/quest.controller";
import QuestSubmissionController from "../controllers/quest_submission.controller";
import NotificationController from "../controllers/notification.controller";
import { StoreController } from "../controllers/store.controller"; // Якщо тут іменований експорт

export function initializeContainer() {
    registerPitchModule();
    registerMatchModule();
    registerUserModule();
    registerNotificationModule(); 
    registerMatchPlayerModule();  
    registerReviewModule();
    registerPaymentModule();
    registerQuestSubmissionModule();
    registerQuestModule();
    registerStoreModule();
}

export function getControllers() {
    return {
        userController: container.get(TYPES.UserController) as UserController,
        matchController: container.get(TYPES.MatchController) as MatchController,
        pitchController: container.get(TYPES.PitchController) as PitchController,
        matchPlayerController: container.get(TYPES.MatchPlayerController) as MatchPlayerController,
        reviewController: container.get(TYPES.ReviewController) as ReviewController,
        paymentController: container.get(TYPES.PaymentController) as PaymentController,
        questController: container.get(TYPES.QuestController) as QuestController,
        questSubmissionController: container.get(TYPES.QuestSubmissionController) as QuestSubmissionController,
        notificationController: container.get(TYPES.NotificationController) as NotificationController,
        storeController: container.get(TYPES.StoreController) as StoreController,
    };
}

export { container };