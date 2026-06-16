import * as express from 'express';
import { authenticate } from '../middlewares/authenticate';

const createNotificationRoutes = (notificationController: any) => {
    const router = express.Router();

    router.get('/my', authenticate, notificationController.getUserNotifications.bind(notificationController));
    router.put('/:id/read', authenticate, notificationController.readNotification.bind(notificationController));

    return router;
};

export default createNotificationRoutes;