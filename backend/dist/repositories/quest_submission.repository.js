"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestSubmissionRepository = void 0;
const db_1 = require("../config/db");
const mapQuestSubmission = (row) => ({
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
class QuestSubmissionRepository {
    async create(data) {
        const query = `
            INSERT INTO quest_submissions (quest_id, user_id, video_url, status)
            VALUES ($1, $2, $3, $4)
                RETURNING *;`;
        const values = [data.questId, data.userId, data.videoUrl, data.status];
        const result = await db_1.pool.query(query, values);
        return mapQuestSubmission(result.rows[0]);
    }
    async findByUserId(userId) {
        const query = `SELECT * FROM quest_submissions WHERE user_id = $1`;
        const result = await db_1.pool.query(query, [userId]);
        return result.rows.map(mapQuestSubmission);
    }
    async findById(id) {
        const query = `SELECT * FROM quest_submissions WHERE id = $1`;
        const result = await db_1.pool.query(query, [id]);
        return result.rows[0] ? mapQuestSubmission(result.rows[0]) : null;
    }
    async updateStatus(id, status, feedback, reviewedBy) {
        const query = `
            UPDATE quest_submissions
            SET status = $1, feedback = $2, reviewed_by = $3, reviewed_at = NOW()
            WHERE id = $4
                RETURNING *;`;
        const values = [status, feedback, reviewedBy, id];
        const result = await db_1.pool.query(query, values);
        return mapQuestSubmission(result.rows[0]);
    }
    async addReward(userId, amount) {
        const query = `UPDATE users SET coins = coins + $1 WHERE id = $2 RETURNING *`;
        const result = await db_1.pool.query(query, [amount, userId]);
        return result.rows[0];
    }
}
exports.QuestSubmissionRepository = QuestSubmissionRepository;
//# sourceMappingURL=quest_submission.repository.js.map