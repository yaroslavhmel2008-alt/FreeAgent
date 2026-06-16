import { pool } from "../config/db";
import { IPayment } from "../domain/payment/payment.interface";
import { IPaymentRepository } from "../domain/payment/payment.repository.interface";
import { PaymentStatus } from "../domain/enums/payment-status.enum";

const mapPayment = (row: any) => ({
    id: row.id,
    ticketId: row.ticket_id,
    amount: row.amount,
    status: row.status,
    createdAt: row.created_at,
});

export class PaymentRepository implements IPaymentRepository {
    async create(data: IPayment) {
        const query = `INSERT INTO payments (ticket_id, amount, status) VALUES ($1, $2, $3) RETURNING *;`;
        const values = [data.ticketId, data.amount, data.status];
        const result = await pool.query(query, values);
        return mapPayment(result.rows[0]);
    }

    async findByTicketId(ticketId: string) {
        const query = `SELECT * FROM payments WHERE ticket_id = $1`;
        const result = await pool.query(query, [ticketId]);
        return result.rows[0] ? mapPayment(result.rows[0]) : null;
    }

    async findByUserId(userId: string) {
        const query = `
            SELECT p.*
            FROM payments p
                     INNER JOIN matches_players mp ON p.ticket_id = mp.id
            WHERE mp.player_id = $1`;
        const result = await pool.query(query, [userId]);
        return result.rows.map(mapPayment);
    }

    async updateStatus(id: string, status: PaymentStatus) {
        const query = `UPDATE payments SET status = $1 WHERE id = $2 RETURNING *;`;
        const result = await pool.query(query, [status, id]);
        return mapPayment(result.rows[0]);
    }

    async findById(id: string) {
        const result = await pool.query('SELECT * FROM payments WHERE id = $1', [id]);
        return result.rows[0] ? mapPayment(result.rows[0]) : null;
    }
}