import {pool} from "../config/db";
import {Pitch} from "../domain/pitch/pitch.entity";
import { IPitchRepository } from "../domain/pitch/pitch.repository.interface";

export class PitchRepository implements IPitchRepository{
    async findById(id: string){
        const query = (`Select * from pitches where id = $1`)
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    async createPitch(data: Pitch){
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
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    async updatePitch(id: string, data: Pitch){
        const query = `
            UPDATE pitches SET name = $1, address = $2, price = $3, rating = $4 WHERE id = $5
                RETURNING *;`;

        const values = [data.name, data.address, data.price, data.rating, id];
        const result = await pool.query(query, values);
        return result.rows[0];
    }
    
    
    async deletePitch(id: string){
        const query = `
        Delete from pitches where id = $1
        RETURNING *
        `
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    async getAll() {
        const query = `SELECT * FROM pitches ORDER BY name ASC`;
        const result = await pool.query(query);
        return result.rows;
    }
}