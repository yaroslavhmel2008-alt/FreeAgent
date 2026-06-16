import { PaymentStatus } from "../enums/payment-status.enum";
import { IPayment } from "./payment.interface";
export declare class Payment implements IPayment {
    ticketId: string;
    amount: number;
    status: PaymentStatus;
    readonly id?: string | undefined;
    createdAt?: Date | undefined;
    constructor(ticketId: string, amount: number, status: PaymentStatus, id?: string | undefined, createdAt?: Date | undefined);
}
//# sourceMappingURL=payment.entity.d.ts.map