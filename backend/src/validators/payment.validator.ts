import { IPayment } from "../domain/payment/payment.interface";
import { IPaymentValidator } from "../domain/payment/payment.validator.interface";

export class PaymentValidator implements IPaymentValidator {
    async validateCreate(data: IPayment) {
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