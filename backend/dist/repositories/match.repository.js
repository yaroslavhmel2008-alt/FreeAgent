"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchRepository = void 0;
const db_1 = require("../config/db");
const mapMatch = (row) => ({
    id: row.id,
    date: row.date,
    maxPlayers: row.max_players,
    pricePerPlayer: row.price_per_player,
    pitchId: row.pitch_id,
    createdBy: row.created_by,
    status: row.status,
    minRating: row.min_rating,
});
class MatchRepository {
    async findMatchesByPlayerId(playerId) {
        const query = `
            SELECT
                m.*,
                mp.status as player_status,
                mp.position_at_match,
                mp.team
            FROM matches m
                     INNER JOIN matches_players mp ON m.id = mp.match_id
            WHERE mp.player_id = $1`;
        const result = await db_1.pool.query(query, [playerId]);
        return result.rows.map(row => ({
            ...mapMatch(row),
            playerStatus: row.player_status,
            positionAtMatch: row.position_at_match,
            team: row.team,
        }));
    }
    async getById(id) {
        const query = `SELECT * FROM matches WHERE id = $1`;
        const result = await db_1.pool.query(query, [id]);
        return result.rows[0] ? mapMatch(result.rows[0]) : null;
    }
    async createMatch(match) {
        const query = `
            INSERT INTO matches (date, max_players, price_per_player, pitch_id, created_by, min_rating)
            VALUES($1, $2, $3, $4, $5, $6)
                RETURNING *;`;
        const values = [
            match.date,
            match.maxPlayers,
            match.pricePerPlayer,
            match.pitchId,
            match.createdBy,
            match.minRating,
        ];
        const result = await db_1.pool.query(query, values);
        return mapMatch(result.rows[0]);
    }
    async updateMatch(id, match) {
        const query = `
            UPDATE matches SET date = $1, max_players = $2, price_per_player = $3, pitch_id = $4 WHERE id = $5
                RETURNING *`;
        const values = [
            match.date,
            match.maxPlayers,
            match.pricePerPlayer,
            match.pitchId,
            id
        ];
        const result = await db_1.pool.query(query, values);
        return mapMatch(result.rows[0]);
    }
    async deleteMatch(id) {
        const query = `DELETE FROM matches WHERE id = $1 RETURNING *`;
        const result = await db_1.pool.query(query, [id]);
        return mapMatch(result.rows[0]);
    }
    async updateStatus(id, status) {
        const query = `UPDATE matches SET status = $1 WHERE id = $2 RETURNING *;`;
        const result = await db_1.pool.query(query, [status, id]);
        return mapMatch(result.rows[0]);
    }
    async getAll(status) {
        const query = status
            ? `SELECT * FROM matches WHERE status = $1 ORDER BY date ASC`
            : `SELECT * FROM matches ORDER BY date ASC`;
        const result = status
            ? await db_1.pool.query(query, [status])
            : await db_1.pool.query(query);
        return result.rows.map(mapMatch);
    }
    async findById(matchId) {
        const result = await db_1.pool.query('SELECT * FROM matches WHERE id = $1', [matchId]);
        return result.rows[0] || null;
    }
}
exports.MatchRepository = MatchRepository;
//# sourceMappingURL=match.repository.js.map