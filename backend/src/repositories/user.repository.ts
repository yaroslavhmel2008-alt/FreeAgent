import {pool} from "../config/db";
import {User} from "../domain/user/user.entity";
import { IUserRepository } from "../domain/user/user.repository.interface";

const mapUser = (row: any) => ({
    id: row.id,
    name: row.name,
    lastname: row.lastname,
    email: row.email,
    phoneNumber: row.phone_number,
    password: row.password,
    position: row.position,
    rating: row.rating,
    level: row.level,
    minRating: row.min_rating,
    balance: row.balance,
    bankAccount: row.bank_account,
    coins: row.coins ?? 0,
    avatarUrl: row.avatar_url,
    role: row.role ?? 'user',
});

export class UserRepository implements IUserRepository {
    async findByEmail(email: string) {
        const query = `SELECT * FROM users WHERE email = $1;`;
        const result = await pool.query(query, [email]);
        return result.rows[0] ? mapUser(result.rows[0]) : null;
    }

    async findByPhone(phoneNumber: string) {
        const query = `SELECT * FROM users WHERE phone_number = $1;`;
        const result = await pool.query(query, [phoneNumber]);
        return result.rows[0] ? mapUser(result.rows[0]) : null;
    }

    async findById(id: string) {
        const query = `SELECT * FROM users WHERE id = $1;`;
        const result = await pool.query(query, [id]);
        return result.rows[0] ? mapUser(result.rows[0]) : null;
    }

    async create(userData: User) {
        const query = `
            INSERT INTO users (name, email, phone_number, password)
            VALUES ($1, $2, $3, $4)
                RETURNING *;`;

        const values = [
            userData.name,
            userData.email,
            userData.phoneNumber || null,
            userData.password,
        ];

        const result = await pool.query(query, values);
        return mapUser(result.rows[0]);
    }

    async updateUser(id: string, userData: User) {
        const query = `
            UPDATE users SET name = $1, email = $2, phone_number = $3, password = $4
            WHERE id = $5 RETURNING *;`;

        const values = [
            userData.name,
            userData.email,
            userData.phoneNumber,
            userData.password,
            id
        ];

        const result = await pool.query(query, values);
        return mapUser(result.rows[0]);
    }

    async deleteUser(id: string) {
        const query = `DELETE FROM users WHERE id = $1 RETURNING *;`;
        const result = await pool.query(query, [id]);
        return mapUser(result.rows[0]);
    }

    async updateRating(id: string, rating: number) {
        const query = `UPDATE users SET rating = $1 WHERE id = $2 RETURNING *;`;
        const result = await pool.query(query, [rating, id]);
        return mapUser(result.rows[0]);
    }

    async updateBalance(id: string, balance: number) {
        const query = `UPDATE users SET balance = $1 WHERE id = $2 RETURNING *;`;
        const result = await pool.query(query, [balance, id]);
        return mapUser(result.rows[0]);
    }

    // Додаємо бали користувачу
    async addRating(userId: string, pointsToAdd: number) {
        const query = `
            UPDATE users 
            SET rating = COALESCE(rating, 0) + $1 
            WHERE id = $2 
            RETURNING *;
        `;
        // COALESCE потрібен, якщо rating раптом null, щоб він рахував від 0
        const result = await pool.query(query, [pointsToAdd, userId]);
        return result.rows[0];
    }

    async addReward(userId: string, amount: number) {
        const query = `
            UPDATE users
            SET rating = rating + $1,
                coins = coins + $1,
                -- 🔥 Магія автоматичного рівня прямо в SQL:
                level = CASE
                            WHEN rating + $1 >= 500 THEN 'advanced'
                            WHEN rating + $1 >= 150 THEN 'intermediate'
                            ELSE 'beginner'
                    END
            WHERE id = $2
                RETURNING rating, coins, level;
        `;
        const result = await pool.query(query, [amount, userId]);
        return result.rows[0];
    }

    async subtractRating(userId: string, penaltyAmount: number) {
        const query = `
            UPDATE users
            SET rating = GREATEST(0, rating - $1),
                level = CASE
                            WHEN GREATEST(0, rating - $1) >= 500 THEN 'advanced'
                            WHEN GREATEST(0, rating - $1) >= 150 THEN 'intermediate'
                            ELSE 'beginner'
                    END
            WHERE id = $2
                RETURNING rating, level;
        `;
        const result = await pool.query(query, [penaltyAmount, userId]);
        return result.rows[0];
    }

    async updateCoins(id: string, coins: number) {
        const query = `UPDATE users SET coins = $1 WHERE id = $2 RETURNING *;`;
        const result = await pool.query(query, [coins, id]);
        return mapUser(result.rows[0]);
    }
}