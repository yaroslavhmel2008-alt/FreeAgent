import {pool} from "../config/db";
import {IMatchPlayer} from "../domain/match_player/match_player.interface";
import { IMatchPlayerRepository } from "../domain/match_player/match_player.repository.interface";

const mapMatchPlayer = (row: any) => ({
    id: row.id,
    matchId: row.match_id,
    playerId: row.player_id,
    status: row.status,
    positionAtMatch: row.position_at_match,
    team: row.team,
    isPaid: row.is_paid,
    createdAt: row.created_at,
});

export class MatchPlayerRepository implements IMatchPlayerRepository {

    async findPlayersByMatchId(matchId: string) {
        const query = `
            SELECT
                u.name,
                u.lastname,
                u.rating,
                mp.status,
                mp.position_at_match,
                mp.team
            FROM users u INNER JOIN matches_players mp ON u.id = mp.player_id
            WHERE mp.match_id = $1`;

        const result = await pool.query(query, [matchId]);
        return result.rows.map(row => ({
            name: row.name,
            lastname: row.lastname,
            rating: row.rating,
            status: row.status,
            positionAtMatch: row.position_at_match,
            team: row.team,
        }));
    }

    async findById(id: string) {
        const query = `SELECT * FROM matches_players WHERE id = $1`;
        const result = await pool.query(query, [id]);
        return result.rows[0] ? mapMatchPlayer(result.rows[0]) : null;
    }

    async findByPlayerAndMatch(userId: string, matchId: string) {
        const query = `SELECT * FROM matches_players WHERE player_id = $1 AND match_id = $2`;
        const result = await pool.query(query, [userId, matchId]);
        return result.rows[0] ? mapMatchPlayer(result.rows[0]) : null;
    }

    async createMatchPlayer(matchPlayer: IMatchPlayer){
        const query = `INSERT INTO matches_players(match_id, player_id, status, position_at_match, team)
                       VALUES ($1, $2, $3, $4, $5)
                           RETURNING *;`;

        const values = [
            matchPlayer.matchId,
            matchPlayer.playerId,
            matchPlayer.status,
            matchPlayer.positionAtMatch,
            matchPlayer.team,
        ];

        const result = await pool.query(query, values);
        return mapMatchPlayer(result.rows[0]);
    }

    async updateMatchPlayer(id: string, matchPlayer: Partial<IMatchPlayer>){
        const query = `
            UPDATE matches_players SET status = $1, position_at_match = $2, team = $3 WHERE id = $4
                RETURNING *;`;

        const values = [
            matchPlayer.status,
            matchPlayer.positionAtMatch,
            matchPlayer.team,
            id
        ];

        const result = await pool.query(query, values);
        return mapMatchPlayer(result.rows[0]);
    }

    async deleteMatchPlayer(id: string){
        const query = `DELETE FROM matches_players WHERE id = $1 RETURNING *;`;
        const result = await pool.query(query, [id]);
        return mapMatchPlayer(result.rows[0]);
    }

    async deleteByUserAndMatch(userId: string, matchId: string){
        const query = `DELETE FROM matches_players WHERE player_id = $1 AND match_id = $2 RETURNING *;`;
        const result = await pool.query(query, [userId, matchId]);
        return result.rows[0] ? mapMatchPlayer(result.rows[0]) : null;
    }

    async updateIsPaid(id: string) {
        const query = `UPDATE matches_players SET is_paid = true WHERE id = $1 RETURNING *;`;
        const result = await pool.query(query, [id]);
        return mapMatchPlayer(result.rows[0]);
    }

    async delete(userId: string, matchId: string): Promise<any> {
        await pool.query(
            'DELETE FROM match_players WHERE user_id = $1 AND match_id = $2',
            [userId, matchId]
        );
        return { success: true };
    }
}