"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentRepository = void 0;
const db_1 = require("../config/db");
const mapPayment = (row) => ({
    id: row.id,
    ticketId: row.ticket_id,
    amount: row.amount,
    status: row.status,
    createdAt: row.created_at,
});
class PaymentRepository {
    async create(data) {
        const query = `INSERT INTO payments (ticket_id, amount, status) VALUES ($1, $2, $3) RETURNING *;`;
        const values = [data.ticketId, data.amount, data.status];
        const result = await db_1.pool.query(query, values);
        return mapPayment(result.rows[0]);
    }
    async findByTicketId(ticketId) {
        const query = `SELECT * FROM payments WHERE ticket_id = $1`;
        const result = await db_1.pool.query(query, [ticketId]);
        return result.rows[0] ? mapPayment(result.rows[0]) : null;
    }
    async findByUserId(userId) {
        const query = `
            SELECT p.*
            FROM payments p
                     INNER JOIN matches_players mp ON p.ticket_id = mp.id
            WHERE mp.player_id = $1`;
        const result = await db_1.pool.query(query, [userId]);
        return result.rows.map(mapPayment);
    }
    async updateStatus(id, status) {
        const query = `UPDATE payments SET status = $1 WHERE id = $2 RETURNING *;`;
        const result = await db_1.pool.query(query, [status, id]);
        return mapPayment(result.rows[0]);
    }
    async findById(id) {
        const result = await db_1.pool.query('SELECT * FROM payments WHERE id = $1', [id]);
        return result.rows[0] ? mapPayment(result.rows[0]) : null;
    }
}
exports.PaymentRepository = PaymentRepository;
//# sourceMappingURL=payment.repository.js.map