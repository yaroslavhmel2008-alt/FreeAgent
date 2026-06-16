import { pool } from "../config/db";
import { IReview } from "../domain/review/review.interface";
import { IReviewRepository } from "../domain/review/review.repository.interface";

const mapReview = (row: any) => ({
    id: row.id,
    ticketId: row.ticket_id,
    rating: row.rating,
    comment: row.comment,
    createdAt: row.created_at,
});

export class ReviewRepository implements IReviewRepository {
    async create(data: IReview) {
        const query = `INSERT INTO reviews (ticket_id, rating, comment) VALUES ($1, $2, $3) RETURNING *;`;
        const values = [data.ticketId, data.rating, data.comment];
        const result = await pool.query(query, values);
        return mapReview(result.rows[0]);
    }

    async findByTicketId(ticketId: string) {
        const query = `SELECT * FROM reviews WHERE ticket_id = $1`;
        const result = await pool.query(query, [ticketId]);
        return result.rows.map(mapReview);
    }

    async findByMatchId(matchId: string) {
        const query = `
            SELECT r.*
            FROM reviews r
                     INNER JOIN matches_players mp ON r.ticket_id = mp.id
            WHERE mp.match_id = $1`;
        const result = await pool.query(query, [matchId]);
        return result.rows.map(mapReview);
    }

    async findByUserAndMatch(userId: string, matchId: string) {
        const query = `
            SELECT r.*
            FROM reviews r
                     INNER JOIN matches_players mp ON r.ticket_id = mp.id
            WHERE mp.player_id = $1 AND mp.match_id = $2`;
        const result = await pool.query(query, [userId, matchId]);
        return result.rows[0] ? mapReview(result.rows[0]) : null;
    }
}