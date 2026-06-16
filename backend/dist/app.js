"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const container_1 = require("./container");
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const match_routes_1 = __importDefault(require("./routes/match.routes"));
const pitch_routes_1 = __importDefault(require("./routes/pitch.routes"));
const match_player_routes_1 = __importDefault(require("./routes/match_player.routes"));
const review_routes_1 = __importDefault(require("./routes/review.routes"));
const payment_routes_1 = __importDefault(require("./routes/payment.routes"));
const quest_routes_1 = __importDefault(require("./routes/quest.routes"));
const quest_submission_routes_1 = __importDefault(require("./routes/quest_submission.routes"));
const notification_routes_1 = __importDefault(require("./routes/notification.routes"));
const store_routes_1 = __importDefault(require("./routes/store.routes"));
// 1. Ініціалізація DI контейнера
(0, container_1.initializeContainer)();
// 2. Отримання контролерів з перевіркою
const controllers = (0, container_1.getControllers)();
if (!controllers) {
    throw new Error("Контролери не були завантажені! Перевір initializeContainer у src/container.ts");
}
const { userController, matchController, pitchController, matchPlayerController, reviewController, paymentController, questController, questSubmissionController, notificationController, storeController } = controllers;
// 3. Захист від undefined (якщо якийсь контролер не підключено)
const requiredControllers = { userController, matchController, pitchController, matchPlayerController, reviewController, paymentController, questController, questSubmissionController, notificationController, storeController };
Object.entries(requiredControllers).forEach(([name, controller]) => {
    if (!controller) {
        throw new Error(`Контролер ${name} дорівнює undefined! Перевір, чи він доданий у container.ts`);
    }
});
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// 4. Підключення роутів
app.use('/users', (0, user_routes_1.default)(userController));
app.use('/matches', (0, match_routes_1.default)(matchController));
app.use('/pitches', (0, pitch_routes_1.default)(pitchController));
app.use('/match-players', (0, match_player_routes_1.default)(matchPlayerController));
app.use('/reviews', (0, review_routes_1.default)(reviewController));
app.use('/payments', (0, payment_routes_1.default)(paymentController));
app.use('/api/quests', (0, quest_routes_1.default)(questController));
app.use('/api/quest-submissions', (0, quest_submission_routes_1.default)(questSubmissionController));
app.use('/notifications', (0, notification_routes_1.default)(notificationController));
app.use('/store', (0, store_routes_1.default)(storeController));
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Server is running' });
});
app.use((req, res) => {
    res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} not found` });
});
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({ success: false, message: err.message || 'Internal Server Error' });
});
exports.default = app;
//# sourceMappingURL=app.js.map