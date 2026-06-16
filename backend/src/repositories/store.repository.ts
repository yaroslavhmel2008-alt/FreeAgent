import { pool } from "../config/db";
import { IStoreItem } from "../domain/store/store_item.interface";
import {IStoreRepository} from "../domain/store/store.repository.interface";

export class StoreRepository implements IStoreRepository {
    async getAllItems(): Promise<IStoreItem[]> {
        const result = await pool.query(`SELECT * FROM store_items ORDER BY created_at DESC`);
        return result.rows.map(row => ({
            id: row.id,
            name: row.name,
            description: row.description,
            priceCoins: parseFloat(row.price_coins), // Переводимо NUMERIC в число
            itemType: row.item_type,
            imageUrl: row.image_url,
            createdAt: row.created_at
        }));
    }

    async getItemById(id: string): Promise<IStoreItem | null> {
        const result = await pool.query(`SELECT * FROM store_items WHERE id = $1`, [id]);
        if (result.rows.length === 0) return null;
        const row = result.rows[0];

        return {
            id: row.id,
            name: row.name,
            description: row.description,
            priceCoins: parseFloat(row.price_coins),
            itemType: row.item_type,
            imageUrl: row.image_url,
            createdAt: row.created_at
        };
    }

    // 🔥 Магія транзакції: або виконується ВСЕ, або НІЧОГО
    async purchaseItem(userId: string, itemId: string, price: number): Promise<boolean> {
        const client = await pool.connect();
        try {
            await client.query('BEGIN');

            // Додаємо AND coins >= $1, щоб запобігти від'ємному балансу
            const updateResult = await client.query(`
            UPDATE users 
            SET coins = coins - $1 
            WHERE id = $2 AND coins >= $1
        `, [price, userId]);

            // Якщо жодного рядка не оновлено, значить балансу недостатньо
            if (updateResult.rowCount === 0) {
                throw new Error("Недостатньо монет на балансі");
            }

            await client.query(`
                INSERT INTO user_inventory (user_id, item_id)
                VALUES ($1, $2)
            `, [userId, itemId]);

            await client.query('COMMIT');
            return true;
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    }
}