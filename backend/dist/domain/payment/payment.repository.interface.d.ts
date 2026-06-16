import { IPayment } from "./payment.interface";
import { PaymentStatus } from "../enums/payment-status.enum";
export interface IPaymentRepository {
    create(data: IPayment): Promise<IPayment>;
    findByTicketId(ticketId: string): Promise<IPayment | null>;
    findByUserId(userId: string): Promise<IPayment[]>;
    updateStatus(id: string, status: PaymentStatus): Promise<any>;
    findById(id: string): Promise<any>;
}
//# sourceMappingURL=payment.repository.interface.d.ts.map