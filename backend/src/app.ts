import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { initializeContainer, getControllers } from './container';
import createUserRoutes from './routes/user.routes';
import createMatchRoutes from './routes/match.routes';
import createPitchRoutes from './routes/pitch.routes';
import createMatchPlayerRoutes from './routes/match_player.routes';
import createReviewRoutes from './routes/review.routes';
import createPaymentRoutes from './routes/payment.routes';
import createQuestRoutes from './routes/quest.routes';
import createQuestSubmissionRoutes from './routes/quest_submission.routes';
import createNotificationRoutes from './routes/notification.routes';
import createStoreRoutes from "./routes/store.routes";
import uploadRoutes from './routes/upload.routes';

// 1. Ініціалізація DI контейнера
initializeContainer();

// 2. Отримання контролерів з перевіркою
const controllers = getControllers();

if (!controllers) {
    throw new Error("Контролери не були завантажені! Перевір initializeContainer у src/container.ts");
}

const {
    userController,
    matchController,
    pitchController,
    matchPlayerController,
    reviewController,
    paymentController,
    questController,
    questSubmissionController,
    notificationController,
    storeController
} = controllers;

// 3. Захист від undefined (якщо якийсь контролер не підключено)
const requiredControllers = { userController, matchController, pitchController, matchPlayerController, reviewController, paymentController, questController, questSubmissionController, notificationController, storeController };

Object.entries(requiredControllers).forEach(([name, controller]) => {
    if (!controller) {
        throw new Error(`Контролер ${name} дорівнює undefined! Перевір, чи він доданий у container.ts`);
    }
});

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Підключення роутів
app.use('/users', createUserRoutes(userController));
app.use('/matches', createMatchRoutes(matchController));
app.use('/pitches', createPitchRoutes(pitchController));
app.use('/match-players', createMatchPlayerRoutes(matchPlayerController));
app.use('/reviews', createReviewRoutes(reviewController));
app.use('/payments', createPaymentRoutes(paymentController));
app.use('/api/quests', createQuestRoutes(questController));
app.use('/api/quest-submissions', createQuestSubmissionRoutes(questSubmissionController));
app.use('/notifications', createNotificationRoutes(notificationController));
app.use('/store', createStoreRoutes(storeController));
app.use('/upload', uploadRoutes);

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'OK', message: 'Server is running' });
});

app.use((req: Request, res: Response) => {
    res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} not found` });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({ success: false, message: err.message || 'Internal Server Error' });
});

export default app;