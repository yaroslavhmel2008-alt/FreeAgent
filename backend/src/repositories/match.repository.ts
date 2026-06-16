import {pool} from "../config/db";
import {Match} from "../domain/match/match.entity";
import { IMatchRepository } from "../domain/match/match.repository.interface";

const mapMatch = (row: any) => ({
    id: row.id,
    date: row.date,
    maxPlayers: row.max_players,
    pricePerPlayer: row.price_per_player,
    pitchId: row.pitch_id,
    createdBy: row.created_by,
    status: row.status,
    minRating: row.min_rating,
    duration: row.duration ?? 90,
});

export class MatchRepository implements IMatchRepository {
    async findMatchesByPlayerId(playerId: string) {
        const query = `
            SELECT
                m.*,
                mp.status as player_status,
                mp.position_at_match,
                mp.team
            FROM matches m
                     INNER JOIN matches_players mp ON m.id = mp.match_id
            WHERE mp.player_id = $1`;

        const result = await pool.query(query, [playerId]);
        return result.rows.map(row => ({
            ...mapMatch(row),
            playerStatus: row.player_status,
            positionAtMatch: row.position_at_match,
            team: row.team,
        }));
    }

    async getById(id: string) {
        const query = `SELECT * FROM matches WHERE id = $1`;
        const result = await pool.query(query, [id]);
        return result.rows[0] ? mapMatch(result.rows[0]) : null;
    }

    async createMatch(match: Match) {
        const query = `
            INSERT INTO matches (date, max_players, price_per_player, pitch_id, created_by, min_rating, duration)
            VALUES($1, $2, $3, $4, $5, $6, $7)
                RETURNING *;`;

        const values = [
            match.date,
            match.maxPlayers,
            match.pricePerPlayer,
            match.pitchId,
            match.createdBy,
            match.minRating,
            match.duration ?? 90,
        ];

        const result = await pool.query(query, values);
        return mapMatch(result.rows[0]);
    }

    async updateMatch(id: string, match: Match) {
        const query = `
            UPDATE matches SET date = $1, max_players = $2, price_per_player = $3, pitch_id = $4, duration = $5
            WHERE id = $6
                RETURNING *`;

        const values = [
            match.date,
            match.maxPlayers,
            match.pricePerPlayer,
            match.pitchId,
            match.duration ?? 90,
            id
        ];

        const result = await pool.query(query, values);
        return mapMatch(result.rows[0]);
    }

    async deleteMatch(id: string) {
        const query = `DELETE FROM matches WHERE id = $1 RETURNING *`;
        const result = await pool.query(query, [id]);
        return mapMatch(result.rows[0]);
    }

    async updateStatus(id: string, status: string) {
        const query = `UPDATE matches SET status = $1 WHERE id = $2 RETURNING *;`;
        const result = await pool.query(query, [status, id]);
        return mapMatch(result.rows[0]);
    }

    async getAll(status?: string) {
        const query = status
            ? `SELECT * FROM matches WHERE status = $1 ORDER BY date ASC`
            : `SELECT * FROM matches ORDER BY date ASC`;

        const result = status
            ? await pool.query(query, [status])
            : await pool.query(query);

        return result.rows.map(mapMatch);
    }

    async findById(matchId: string): Promise<any> {
        const result = await pool.query('SELECT * FROM matches WHERE id = $1', [matchId]);
        return result.rows[0] || null;
    }
}