import { PaymentStatus } from "../enums/payment-status.enum";
export interface IPayment {
    readonly id?: string;
    ticketId: string;
    amount: number;
    status: PaymentStatus;
    createdAt?: Date;
}
//# sourceMappingURL=payment.interface.d.ts.map