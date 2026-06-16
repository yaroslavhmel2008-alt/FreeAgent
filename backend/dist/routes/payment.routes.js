"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = createPaymentRoutes;
const express_1 = require("express");
const authenticate_1 = require("../middlewares/authenticate");
// Функція, яка ПОВЕРТАЄ роутер
function createPaymentRoutes(paymentController) {
    const router = (0, express_1.Router)();
    // Тепер це методи роутера, а не обробники запитів
    router.post('/replenish', authenticate_1.authenticate, paymentController.replenish.bind(paymentController));
    router.post('/webhook', paymentController.handleWebhook.bind(paymentController));
    return router; // Ось що має приймати app.use
}
//# sourceMappingURL=payment.routes.js.map