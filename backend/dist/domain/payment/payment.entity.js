"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Payment = void 0;
class Payment {
    constructor(ticketId, amount, status, id, createdAt) {
        this.ticketId = ticketId;
        this.amount = amount;
        this.status = status;
        this.id = id;
        this.createdAt = createdAt;
    }
}
exports.Payment = Payment;
//# sourceMappingURL=payment.entity.js.map