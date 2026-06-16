"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentValidator = void 0;
class PaymentValidator {
    async validateCreate(data) {
        if (!data.ticketId || typeof data.ticketId !== "string" || data.ticketId.trim() === "") {
            throw new Error("Не вказано ID ticket.");
        }
        if (data.amount === undefined || data.amount === null) {
            throw new Error("Не вказано суму оплати.");
        }
        if (typeof data.amount !== "number" || data.amount <= 0) {
            throw new Error("Сума оплати має бути більше 0.");
        }
    }
}
exports.PaymentValidator = PaymentValidator;
//# sourceMappingURL=payment.validator.js.map