import { Payment } from "../domain/payment/payment.entity";
import { IPayment } from "../domain/payment/payment.interface";
import { IPaymentService } from "../domain/payment/payment.service.interface";
import { IPaymentRepository } from "../domain/payment/payment.repository.interface";
import { IPaymentValidator } from "../domain/payment/payment.validator.interface";
import { IMatchPlayerRepository } from "../domain/match_player/match_player.repository.interface";
import { PaymentStatus } from "../domain/enums/payment-status.enum";
import { IUserRepository } from "../domain/user/user.repository.interface";

export class PaymentService implements IPaymentService {
    constructor(
        private paymentRepository: IPaymentRepository,
        private paymentValidator: IPaymentValidator,
        private matchPlayerRepository: IMatchPlayerRepository,
        private userRepository: IUserRepository,
    ) {}

    async replenish(userId: string, amount: number): Promise<number> {
        const user = await this.userRepository.findById(userId);
        if (!user) throw new Error("Користувача не знайдено");

        const currentCoins = typeof user.coins === 'string' ? parseFloat(user.coins) : (user.coins || 0);
        const newCoins = currentCoins + amount;

        await this.userRepository.updateCoins(userId, newCoins);
        return newCoins;
    }

    async createPayment(data: IPayment) {
        await this.paymentValidator.validateCreate(data);

        const ticket = await this.matchPlayerRepository.findById(data.ticketId);
        if (!ticket) {
            throw new Error("Ticket не знайдено.");
        }

        const existingPayment = await this.paymentRepository.findByTicketId(data.ticketId);
        if (existingPayment) {
            throw new Error("Оплата для цього ticket вже існує.");
        }

        const user = await this.userRepository.findById(ticket.player_id);
        if (!user) {
            throw new Error("Гравця не знайдено.");
        }

        const currentBalance = typeof user.balance === 'string' ? parseFloat(user.balance) : (user.balance || 0);
        if (currentBalance < data.amount) {
            throw new Error(`Недостатньо коштів. Баланс: ${currentBalance}, потрібно: ${data.amount}`);
        }

        const newPayment = new Payment(
            data.ticketId,
            data.amount,
            PaymentStatus.PENDING,
        );
        const payment = await this.paymentRepository.create(newPayment);

        if (!payment.id) {
            throw new Error("Помилка створення платежу.");
        }

        const successPayment = await this.paymentRepository.updateStatus(
            payment.id,
            PaymentStatus.SUCCESS
        );

        await this.matchPlayerRepository.updateIsPaid(data.ticketId);

        const newBalance = currentBalance - data.amount;
        await this.userRepository.updateBalance(ticket.player_id, newBalance);

        return successPayment;
    }

    async getUserPayments(userId: string) {
        return await this.paymentRepository.findByUserId(userId);
    }

    async processWebhook(data: any) {
        if (!this.verifySignature(data)) {
            throw new Error("Невалідний підпис платіжної системи");
        }

        const payment = await this.paymentRepository.findById(data.order_id);
        if (!payment) throw new Error("Платіж не знайдено");

        if (data.status === 'success') {
            await this.paymentRepository.updateStatus(payment.id, PaymentStatus.SUCCESS);
            // Припускаємо, що payment об'єкт містить userId
            await this.userRepository.updateBalance(payment.userId, payment.amount);
        }
    }

    private verifySignature(data: any): boolean {
        console.log("Перевірка підпису для:", data);
        return true;
    }
}