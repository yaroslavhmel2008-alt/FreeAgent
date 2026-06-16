import { Request, Response } from 'express';
import { IPaymentService } from "../domain/payment/payment.service.interface";
export declare class PaymentController {
    private paymentService;
    constructor(paymentService: IPaymentService);
    replenish(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    handleWebhook: (req: Request, res: Response) => Promise<void>;
}
//# sourceMappingURL=payment.controller.d.ts.map