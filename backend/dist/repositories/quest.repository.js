"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestRepository = void 0;
const db_1 = require("../config/db");
const mapQuest = (row) => ({
    id: row.id,
    title: row.title,
    description: row.description,
    videoUrl: row.video_url,
    minLevel: row.min_level,
    maxLevel: row.max_level,
    ratingReward: row.rating_reward,
    createdAt: row.created_at,
    requiredQuestId: row.required_quest_id,
    // 🔥 Магія для фронтенду:
    isCompleted: row.submission_status === 'APPROVED',
    isPending: row.submission_status === 'PENDING',
    // Квест заблоковано, якщо він вимагає попереднього квесту, а той ЩЕ НЕ APPROVED
    isLocked: row.required_quest_id ? row.required_quest_status !== 'APPROVED' : false,
    submissionStatus: row.submission_status || null,
});
class QuestRepository {
    async create(data) {
        const query = `
            INSERT INTO quests (title, description, video_url, min_level, max_level, rating_reward, required_quest_id)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
                RETURNING *;`;
        const values = [
            data.title, data.description, data.videoUrl || null,
            data.minLevel, data.maxLevel, data.ratingReward,
            data.requiredQuestId || null,
        ];
        const result = await db_1.pool.query(query, values);
        return mapQuest(result.rows[0]);
    }
    // 🛠️ Додали userId, щоб знати, чиї сабмішени шукати
    async findByLevel(level, userId) {
        const query = `
            SELECT
                q.*,
                qs.status AS submission_status,
                req_qs.status AS required_quest_status
            FROM quests q
                     -- Шукаємо сабмішен на поточний квест:
                     LEFT JOIN quest_submissions qs
                               ON q.id = qs.quest_id AND qs.user_id = $2
                -- Шукаємо сабмішен на ПОПЕРЕДНІЙ квест (щоб знати, чи знімати замок):
                     LEFT JOIN quest_submissions req_qs
                               ON q.required_quest_id = req_qs.quest_id AND req_qs.user_id = $2
            WHERE q.min_level = $1
            ORDER BY q.created_at ASC;
        `;
        // Передаємо $1 (level) та $2 (userId)
        const result = await db_1.pool.query(query, [level, userId]);
        return result.rows.map(mapQuest);
    }
    async findById(id) {
        const query = `SELECT * FROM quests WHERE id = $1`;
        const result = await db_1.pool.query(query, [id]);
        return result.rows[0] ? mapQuest(result.rows[0]) : null;
    }
    async addReward(userId, amount) {
        const query = `UPDATE users SET coins = coins + $1 WHERE id = $2 RETURNING *`;
        const result = await db_1.pool.query(query, [amount, userId]);
        return result.rows[0];
    }
}
exports.QuestRepository = QuestRepository;
//# sourceMappingURL=quest.repository.js.map