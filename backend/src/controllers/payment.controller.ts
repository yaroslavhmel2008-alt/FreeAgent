import { Request, Response } from 'express';
import {IPaymentService} from "../domain/payment/payment.service.interface";

export class PaymentController {
    // Вказуємо правильний тип замість any
    constructor(private paymentService: IPaymentService) {}

    async replenish(req: Request, res: Response) {
        try {
            // Тепер це працює безпечно!
            const userId = req.user.id;
            const { amount } = req.body;

            if (!amount || amount <= 0) {
                return res.status(400).json({ success: false, message: "Некоректна сума" });
            }

            const newBalance = await this.paymentService.replenish(userId, amount);
            return res.json({ success: true, newBalance });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    handleWebhook = async (req: Request, res: Response) => {
        try {
            await this.paymentService.processWebhook(req.body);
            res.status(200).send('OK'); // Платіжна система чекає на таку відповідь
        } catch (error) {
            res.status(400).send('Error');
        }
    };
}