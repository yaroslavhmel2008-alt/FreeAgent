"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationRepository = void 0;
const db_1 = require("../config/db");
const mapNotification = (row) => ({
    id: row.id,
    userId: row.user_id,
    message: row.message,
    isRead: row.is_read,
    createdAt: row.created_at,
});
class NotificationRepository {
    async create(notification) {
        const query = `INSERT INTO notifications (user_id, message, is_read) VALUES ($1, $2, $3) RETURNING *;`;
        const values = [notification.userId, notification.message, notification.isRead || false];
        const result = await db_1.pool.query(query, values);
        return mapNotification(result.rows[0]);
    }
    async findByUserId(userId) {
        const query = `SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC;`;
        const result = await db_1.pool.query(query, [userId]);
        return result.rows.map(mapNotification);
    }
    async markAsRead(id) {
        const query = `UPDATE notifications SET is_read = true WHERE id = $1 RETURNING *;`;
        const result = await db_1.pool.query(query, [id]);
        return mapNotification(result.rows[0]);
    }
}
exports.NotificationRepository = NotificationRepository;
//# sourceMappingURL=notification.repository.js.map