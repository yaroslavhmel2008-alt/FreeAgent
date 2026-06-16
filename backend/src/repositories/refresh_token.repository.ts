import { pool } from "../config/db";
import {IRefreshTokenRepository} from "../domain/auth/refresh_token.repository.interface";

export class RefreshTokenRepository implements IRefreshTokenRepository {
    async create(userId: string, token: string) {
        const query = `
        INSERT INTO refresh_tokens (user_id, token, expires_at)
        VALUES ($1, $2, NOW() + INTERVAL '7 days')
        RETURNING *;`;
        const result = await pool.query(query, [userId, token]);
        return result.rows[0];
    }

    async findByToken(token: string) {
        const query = `SELECT * FROM refresh_tokens WHERE token = $1 AND expires_at > NOW()`;
        const result = await pool.query(query, [token]);
        return result.rows[0];
    }

    async deleteByToken(token: string) {
        const query = `DELETE FROM refresh_tokens WHERE token = $1`;
        await pool.query(query, [token]);
    }

    async deleteByUserId(userId: string) {
        const query = `DELETE FROM refresh_tokens WHERE user_id = $1`;
        await pool.query(query, [userId]);
    }
}