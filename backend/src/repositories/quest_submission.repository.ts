import { pool } from "../config/db";
import { IQuestSubmission } from "../domain/quest_submission/quest_submission.interface";
import { IQuestSubmissionRepository } from "../domain/quest_submission/quest_submission.repository.interface";
import { SubmissionStatus } from "../domain/enums/submission-status.enum";

const mapQuestSubmission = (row: any) => ({
    id: row.id,
    questId: row.quest_id,
    userId: row.user_id,
    videoUrl: row.video_url,
    status: row.status,
    feedback: row.feedback,
    reviewedBy: row.reviewed_by,
    reviewedAt: row.reviewed_at,
    createdAt: row.created_at,
});

export class QuestSubmissionRepository implements IQuestSubmissionRepository {
    async create(data: IQuestSubmission) {
        const query = `
            INSERT INTO quest_submissions (quest_id, user_id, video_url, status)
            VALUES ($1, $2, $3, $4)
                RETURNING *;`;

        const values = [data.questId, data.userId, data.videoUrl, data.status];
        const result = await pool.query(query, values);
        return mapQuestSubmission(result.rows[0]);
    }

    async findByUserId(userId: string) {
        const query = `SELECT * FROM quest_submissions WHERE user_id = $1`;
        const result = await pool.query(query, [userId]);
        return result.rows.map(mapQuestSubmission);
    }

    async findById(id: string) {
        const query = `SELECT * FROM quest_submissions WHERE id = $1`;
        const result = await pool.query(query, [id]);
        return result.rows[0] ? mapQuestSubmission(result.rows[0]) : null;
    }

    async updateStatus(id: string, status: SubmissionStatus, feedback?: string, reviewedBy?: string) {
        const query = `
            UPDATE quest_submissions
            SET status = $1, feedback = $2, reviewed_by = $3, reviewed_at = NOW()
            WHERE id = $4
                RETURNING *;`;

        const values = [status, feedback, reviewedBy, id];
        const result = await pool.query(query, values);
        return mapQuestSubmission(result.rows[0]);
    }
    
    async addReward(userId: string, amount: number): Promise<any> {
        const query = `UPDATE users SET coins = coins + $1 WHERE id = $2 RETURNING *`;
        const result = await pool.query(query, [amount, userId]);
        return result.rows[0];
    }

    async findAll() {
        const query = `
        SELECT qs.*, u.name as user_name, q.title as quest_title
        FROM quest_submissions qs
        LEFT JOIN users u ON qs.user_id = u.id
        LEFT JOIN quests q ON qs.quest_id = q.id
        ORDER BY qs.created_at DESC
    `;
        const result = await pool.query(query);
        return result.rows.map(row => ({
            ...mapQuestSubmission(row),
            userName: row.user_name,
            questTitle: row.quest_title,
        }));
    }
}