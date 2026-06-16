import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';
import { authenticate } from '../middlewares/authenticate';

// Функція, яка ПОВЕРТАЄ роутер
export default function createPaymentRoutes(paymentController: PaymentController): Router {
    const router = Router();

    // Тепер це методи роутера, а не обробники запитів
    router.post('/replenish', authenticate, paymentController.replenish.bind(paymentController));
    router.post('/webhook', paymentController.handleWebhook.bind(paymentController));

    return router; // Ось що має приймати app.use
}