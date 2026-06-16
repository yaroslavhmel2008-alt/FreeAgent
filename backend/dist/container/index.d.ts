import { container } from "./container";
import UserController from "../controllers/user.controller";
import MatchController from "../controllers/match.controller";
import PitchController from "../controllers/pitch.controller";
import MatchPlayerController from "../controllers/match_player.controller";
import ReviewController from "../controllers/review.controller";
import { PaymentController } from "../controllers/payment.controller";
import QuestController from "../controllers/quest.controller";
import QuestSubmissionController from "../controllers/quest_submission.controller";
import NotificationController from "../controllers/notification.controller";
import { StoreController } from "../controllers/store.controller";
export declare function initializeContainer(): void;
export declare function getControllers(): {
    userController: UserController;
    matchController: MatchController;
    pitchController: PitchController;
    matchPlayerController: MatchPlayerController;
    reviewController: ReviewController;
    paymentController: PaymentController;
    questController: QuestController;
    questSubmissionController: QuestSubmissionController;
    notificationController: NotificationController;
    storeController: StoreController;
};
export { container };
//# sourceMappingURL=index.d.ts.map