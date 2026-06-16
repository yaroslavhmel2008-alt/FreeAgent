"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerPaymentModule = registerPaymentModule;
const container_1 = require("../container");
const types_1 = require("../../types");
const payment_repository_1 = require("../../repositories/payment.repository");
const payment_validator_1 = require("../../validators/payment.validator");
const payment_service_1 = require("../../services/payment.service");
const payment_controller_1 = require("../../controllers/payment.controller");
function registerPaymentModule() {
    container_1.container.singleton(types_1.TYPES.PaymentRepository, () => new payment_repository_1.PaymentRepository());
    container_1.container.singleton(types_1.TYPES.PaymentValidator, () => new payment_validator_1.PaymentValidator());
    container_1.container.singleton(types_1.TYPES.PaymentService, () => new payment_service_1.PaymentService(container_1.container.get(types_1.TYPES.PaymentRepository), container_1.container.get(types_1.TYPES.PaymentValidator), container_1.container.get(types_1.TYPES.MatchPlayerRepository), container_1.container.get(types_1.TYPES.UserRepository)));
    // Тепер без @ts-ignore, бо типи співпадають!
    container_1.container.singleton(types_1.TYPES.PaymentController, () => new payment_controller_1.PaymentController(container_1.container.get(types_1.TYPES.PaymentService)));
}
//# sourceMappingURL=payment.module.js.map