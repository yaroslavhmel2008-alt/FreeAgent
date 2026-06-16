import { IPayment } from "./payment.interface";
export interface IPaymentValidator {
    validateCreate(data: IPayment): Promise<void>;
}
//# sourceMappingURL=payment.validator.interface.d.ts.map