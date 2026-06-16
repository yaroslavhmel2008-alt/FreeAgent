import { container } from "../container";
import { TYPES } from "../../types";
import { PaymentRepository } from "../../repositories/payment.repository";
import { PaymentValidator } from "../../validators/payment.validator";
import { PaymentService } from "../../services/payment.service";
import { PaymentController } from "../../controllers/payment.controller";

export function registerPaymentModule() {
    container.singleton(TYPES.PaymentRepository, () => new PaymentRepository());
    container.singleton(TYPES.PaymentValidator, () => new PaymentValidator());

    container.singleton(TYPES.PaymentService, () => new PaymentService(
        container.get(TYPES.PaymentRepository),
        container.get(TYPES.PaymentValidator),
        container.get(TYPES.MatchPlayerRepository),
        container.get(TYPES.UserRepository),
    ));

    // Тепер без @ts-ignore, бо типи співпадають!
    container.singleton(TYPES.PaymentController, () => new PaymentController(
        container.get(TYPES.PaymentService)
    ));
}