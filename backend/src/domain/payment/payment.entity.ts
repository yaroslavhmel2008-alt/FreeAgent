import { PaymentStatus } from "../enums/payment-status.enum";
import { IPayment } from "./payment.interface";

export class Payment implements IPayment {
    constructor(
        public ticketId: string,
        public amount: number,
        public status: PaymentStatus,
        readonly id?: string,
        public createdAt?: Date
    ) {}
}
