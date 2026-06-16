"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoreRepository = void 0;
const db_1 = require("../config/db");
class StoreRepository {
    async getAllItems() {
        const result = await db_1.pool.query(`SELECT * FROM store_items ORDER BY created_at DESC`);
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
    async getItemById(id) {
        const result = await db_1.pool.query(`SELECT * FROM store_items WHERE id = $1`, [id]);
        if (result.rows.length === 0)
            return null;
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
    async purchaseItem(userId, itemId, price) {
        const client = await db_1.pool.connect();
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
        }
        catch (error) {
            await client.query('ROLLBACK');
            throw error;
        }
        finally {
            client.release();
        }
    }
}
exports.StoreRepository = StoreRepository;
//# sourceMappingURL=store.repository.js.map