"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PitchRepository = void 0;
const db_1 = require("../config/db");
class PitchRepository {
    async findById(id) {
        const query = (`Select * from pitches where id = $1`);
        const result = await db_1.pool.query(query, [id]);
        return result.rows[0];
    }
    async createPitch(data) {
        const query = `
            INSERT INTO pitches (name, address, price, latitude, longitude)
            VALUES ($1, $2, $3, $4, $5)
                RETURNING *
        `;
        const values = [
            data.name,
            data.address,
            data.price || 0,
            data.latitude || null,
            data.longitude || null,
        ];
        const result = await db_1.pool.query(query, values);
        return result.rows[0];
    }
    async updatePitch(id, data) {
        const query = `
            UPDATE pitches SET name = $1, address = $2, price = $3, rating = $4 WHERE id = $5
                RETURNING *;`;
        const values = [data.name, data.address, data.price, data.rating, id];
        const result = await db_1.pool.query(query, values);
        return result.rows[0];
    }
    async deletePitch(id) {
        const query = `
        Delete from pitches where id = $1
        RETURNING *
        `;
        const result = await db_1.pool.query(query, [id]);
        return result.rows[0];
    }
    async getAll() {
        const query = `SELECT * FROM pitches ORDER BY name ASC`;
        const result = await db_1.pool.query(query);
        return result.rows;
    }
}
exports.PitchRepository = PitchRepository;
//# sourceMappingURL=pitch.repository.js.map