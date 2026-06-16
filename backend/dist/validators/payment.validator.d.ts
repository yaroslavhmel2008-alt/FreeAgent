import { IPayment } from "../domain/payment/payment.interface";
import { IPaymentValidator } from "../domain/payment/payment.validator.interface";
export declare class PaymentValidator implements IPaymentValidator {
    validateCreate(data: IPayment): Promise<void>;
}
//# sourceMappingURL=payment.validator.d.ts.map