import { IPayment } from "./payment.interface";
export interface IPaymentService {
    replenish(userId: string, amount: number): Promise<number>;
    createPayment(data: IPayment): Promise<IPayment>;
    getUserPayments(userId: string): Promise<IPayment[]>;
    processWebhook(data: any): Promise<void>;
}
//# sourceMappingURL=payment.service.interface.d.ts.map