"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewRepository = void 0;
const db_1 = require("../config/db");
const mapReview = (row) => ({
    id: row.id,
    ticketId: row.ticket_id,
    rating: row.rating,
    comment: row.comment,
    createdAt: row.created_at,
});
class ReviewRepository {
    async create(data) {
        const query = `INSERT INTO reviews (ticket_id, rating, comment) VALUES ($1, $2, $3) RETURNING *;`;
        const values = [data.ticketId, data.rating, data.comment];
        const result = await db_1.pool.query(query, values);
        return mapReview(result.rows[0]);
    }
    async findByTicketId(ticketId) {
        const query = `SELECT * FROM reviews WHERE ticket_id = $1`;
        const result = await db_1.pool.query(query, [ticketId]);
        return result.rows.map(mapReview);
    }
    async findByMatchId(matchId) {
        const query = `
            SELECT r.*
            FROM reviews r
                     INNER JOIN matches_players mp ON r.ticket_id = mp.id
            WHERE mp.match_id = $1`;
        const result = await db_1.pool.query(query, [matchId]);
        return result.rows.map(mapReview);
    }
    async findByUserAndMatch(userId, matchId) {
        const query = `
            SELECT r.*
            FROM reviews r
                     INNER JOIN matches_players mp ON r.ticket_id = mp.id
            WHERE mp.player_id = $1 AND mp.match_id = $2`;
        const result = await db_1.pool.query(query, [userId, matchId]);
        return result.rows[0] ? mapReview(result.rows[0]) : null;
    }
}
exports.ReviewRepository = ReviewRepository;
//# sourceMappingURL=review.repository.js.map