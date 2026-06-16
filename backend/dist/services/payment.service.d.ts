import { IPayment } from "../domain/payment/payment.interface";
import { IPaymentService } from "../domain/payment/payment.service.interface";
import { IPaymentRepository } from "../domain/payment/payment.repository.interface";
import { IPaymentValidator } from "../domain/payment/payment.validator.interface";
import { IMatchPlayerRepository } from "../domain/match_player/match_player.repository.interface";
import { IUserRepository } from "../domain/user/user.repository.interface";
export declare class PaymentService implements IPaymentService {
    private paymentRepository;
    private paymentValidator;
    private matchPlayerRepository;
    private userRepository;
    constructor(paymentRepository: IPaymentRepository, paymentValidator: IPaymentValidator, matchPlayerRepository: IMatchPlayerRepository, userRepository: IUserRepository);
    replenish(userId: string, amount: number): Promise<number>;
    createPayment(data: IPayment): Promise<any>;
    getUserPayments(userId: string): Promise<IPayment[]>;
    processWebhook(data: any): Promise<void>;
    private verifySignature;
}
//# sourceMappingURL=payment.service.d.ts.map