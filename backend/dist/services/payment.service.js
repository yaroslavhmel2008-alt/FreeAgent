"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const payment_entity_1 = require("../domain/payment/payment.entity");
const payment_status_enum_1 = require("../domain/enums/payment-status.enum");
class PaymentService {
    constructor(paymentRepository, paymentValidator, matchPlayerRepository, userRepository) {
        this.paymentRepository = paymentRepository;
        this.paymentValidator = paymentValidator;
        this.matchPlayerRepository = matchPlayerRepository;
        this.userRepository = userRepository;
    }
    async replenish(userId, amount) {
        const user = await this.userRepository.findById(userId);
        if (!user)
            throw new Error("Користувача не знайдено");
        const currentCoins = typeof user.coins === 'string' ? parseFloat(user.coins) : (user.coins || 0);
        const newCoins = currentCoins + amount;
        await this.userRepository.updateCoins(userId, newCoins);
        return newCoins;
    }
    async createPayment(data) {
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
        const newPayment = new payment_entity_1.Payment(data.ticketId, data.amount, payment_status_enum_1.PaymentStatus.PENDING);
        const payment = await this.paymentRepository.create(newPayment);
        if (!payment.id) {
            throw new Error("Помилка створення платежу.");
        }
        const successPayment = await this.paymentRepository.updateStatus(payment.id, payment_status_enum_1.PaymentStatus.SUCCESS);
        await this.matchPlayerRepository.updateIsPaid(data.ticketId);
        const newBalance = currentBalance - data.amount;
        await this.userRepository.updateBalance(ticket.player_id, newBalance);
        return successPayment;
    }
    async getUserPayments(userId) {
        return await this.paymentRepository.findByUserId(userId);
    }
    async processWebhook(data) {
        if (!this.verifySignature(data)) {
            throw new Error("Невалідний підпис платіжної системи");
        }
        const payment = await this.paymentRepository.findById(data.order_id);
        if (!payment)
            throw new Error("Платіж не знайдено");
        if (data.status === 'success') {
            await this.paymentRepository.updateStatus(payment.id, payment_status_enum_1.PaymentStatus.SUCCESS);
            // Припускаємо, що payment об'єкт містить userId
            await this.userRepository.updateBalance(payment.userId, payment.amount);
        }
    }
    verifySignature(data) {
        console.log("Перевірка підпису для:", data);
        return true;
    }
}
exports.PaymentService = PaymentService;
//# sourceMappingURL=payment.service.js.map