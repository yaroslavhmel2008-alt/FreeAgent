import { pool } from "../config/db";
import { INotification } from "../domain/notification/notification.interface";
import { INotificationRepository } from "../domain/notification/notification.repository.interface";

const mapNotification = (row: any) => ({
    id: row.id,
    userId: row.user_id,
    message: row.message,
    isRead: row.is_read,
    createdAt: row.created_at,
});

export class NotificationRepository implements INotificationRepository {
    async create(notification: INotification): Promise<INotification> {
        const query = `INSERT INTO notifications (user_id, message, is_read) VALUES ($1, $2, $3) RETURNING *;`;
        const values = [notification.userId, notification.message, notification.isRead || false];
        const result = await pool.query(query, values);
        return mapNotification(result.rows[0]);
    }

    async findByUserId(userId: string): Promise<INotification[]> {
        const query = `SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC;`;
        const result = await pool.query(query, [userId]);
        return result.rows.map(mapNotification);
    }

    async markAsRead(id: string): Promise<INotification> {
        const query = `UPDATE notifications SET is_read = true WHERE id = $1 RETURNING *;`;
        const result = await pool.query(query, [id]);
        return mapNotification(result.rows[0]);
    }
}