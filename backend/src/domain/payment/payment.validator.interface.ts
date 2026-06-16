import { IPayment } from "./payment.interface";

export interface IPaymentValidator {
    validateCreate(data: IPayment): Promise<void>;
}
