import { IPayment } from "../domain/payment/payment.interface";
import { IPaymentRepository } from "../domain/payment/payment.repository.interface";
import { PaymentStatus } from "../domain/enums/payment-status.enum";
export declare class PaymentRepository implements IPaymentRepository {
    create(data: IPayment): Promise<{
        id: any;
        ticketId: any;
        amount: any;
        status: any;
        createdAt: any;
    }>;
    findByTicketId(ticketId: string): Promise<{
        id: any;
        ticketId: any;
        amount: any;
        status: any;
        createdAt: any;
    } | null>;
    findByUserId(userId: string): Promise<{
        id: any;
        ticketId: any;
        amount: any;
        status: any;
        createdAt: any;
    }[]>;
    updateStatus(id: string, status: PaymentStatus): Promise<{
        id: any;
        ticketId: any;
        amount: any;
        status: any;
        createdAt: any;
    }>;
    findById(id: string): Promise<{
        id: any;
        ticketId: any;
        amount: any;
        status: any;
        createdAt: any;
    } | null>;
}
//# sourceMappingURL=payment.repository.d.ts.map