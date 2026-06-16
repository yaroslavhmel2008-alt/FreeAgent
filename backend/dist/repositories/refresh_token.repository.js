"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefreshTokenRepository = void 0;
const db_1 = require("../config/db");
class RefreshTokenRepository {
    async create(userId, token) {
        const query = `
        INSERT INTO refresh_tokens (user_id, token, expires_at)
        VALUES ($1, $2, NOW() + INTERVAL '7 days')
        RETURNING *;`;
        const result = await db_1.pool.query(query, [userId, token]);
        return result.rows[0];
    }
    async findByToken(token) {
        const query = `SELECT * FROM refresh_tokens WHERE token = $1 AND expires_at > NOW()`;
        const result = await db_1.pool.query(query, [token]);
        return result.rows[0];
    }
    async deleteByToken(token) {
        const query = `DELETE FROM refresh_tokens WHERE token = $1`;
        await db_1.pool.query(query, [token]);
    }
    async deleteByUserId(userId) {
        const query = `DELETE FROM refresh_tokens WHERE user_id = $1`;
        await db_1.pool.query(query, [userId]);
    }
}
exports.RefreshTokenRepository = RefreshTokenRepository;
//# sourceMappingURL=refresh_token.repository.js.map