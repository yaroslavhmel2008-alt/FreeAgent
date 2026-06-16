"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentController = void 0;
class PaymentController {
    // Вказуємо правильний тип замість any
    constructor(paymentService) {
        this.paymentService = paymentService;
        this.handleWebhook = async (req, res) => {
            try {
                await this.paymentService.processWebhook(req.body);
                res.status(200).send('OK'); // Платіжна система чекає на таку відповідь
            }
            catch (error) {
                res.status(400).send('Error');
            }
        };
    }
    async replenish(req, res) {
        try {
            // Тепер це працює безпечно!
            const userId = req.user.id;
            const { amount } = req.body;
            if (!amount || amount <= 0) {
                return res.status(400).json({ success: false, message: "Некоректна сума" });
            }
            const newBalance = await this.paymentService.replenish(userId, amount);
            return res.json({ success: true, newBalance });
        }
        catch (error) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }
}
exports.PaymentController = PaymentController;
//# sourceMappingURL=payment.controller.js.map