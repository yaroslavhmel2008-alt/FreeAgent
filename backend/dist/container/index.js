"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.container = void 0;
exports.initializeContainer = initializeContainer;
exports.getControllers = getControllers;
const container_1 = require("./container");
Object.defineProperty(exports, "container", { enumerable: true, get: function () { return container_1.container; } });
const types_1 = require("../types");
const user_module_1 = require("./modules/user.module");
const match_module_1 = require("./modules/match.module");
const pitch_module_1 = require("./modules/pitch.module");
const match_player_module_1 = require("./modules/match_player.module");
const review_module_1 = require("./modules/review.module");
const payment_module_1 = require("./modules/payment.module");
const quest_module_1 = require("./modules/quest.module");
const quest_submission_module_1 = require("./modules/quest_submission.module");
const notification_module_1 = require("./modules/notification.module");
const store_module_1 = require("./modules/store.module");
function initializeContainer() {
    (0, pitch_module_1.registerPitchModule)();
    (0, match_module_1.registerMatchModule)();
    (0, user_module_1.registerUserModule)();
    (0, notification_module_1.registerNotificationModule)();
    (0, match_player_module_1.registerMatchPlayerModule)();
    (0, review_module_1.registerReviewModule)();
    (0, payment_module_1.registerPaymentModule)();
    (0, quest_submission_module_1.registerQuestSubmissionModule)();
    (0, quest_module_1.registerQuestModule)();
    (0, store_module_1.registerStoreModule)();
}
function getControllers() {
    return {
        userController: container_1.container.get(types_1.TYPES.UserController),
        matchController: container_1.container.get(types_1.TYPES.MatchController),
        pitchController: container_1.container.get(types_1.TYPES.PitchController),
        matchPlayerController: container_1.container.get(types_1.TYPES.MatchPlayerController),
        reviewController: container_1.container.get(types_1.TYPES.ReviewController),
        paymentController: container_1.container.get(types_1.TYPES.PaymentController),
        questController: container_1.container.get(types_1.TYPES.QuestController),
        questSubmissionController: container_1.container.get(types_1.TYPES.QuestSubmissionController),
        notificationController: container_1.container.get(types_1.TYPES.NotificationController),
        storeController: container_1.container.get(types_1.TYPES.StoreController),
    };
}
//# sourceMappingURL=index.js.map