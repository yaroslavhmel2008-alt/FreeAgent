import {IMatchPlayer} from "../domain/match_player/match_player.interface";
import { IMatchPlayerValidator } from "../domain/match_player/match_player.validator.interface";

const VALID_POSITIONS = ['GK', 'CB', 'LB', 'RB', 'CM', 'ST'];
const VALID_STATUSES = ['Registered', 'Declined', 'Played', 'No-Show'];
const VALID_TEAMS = ['A', 'B'];

export class MatchPlayerValidator implements IMatchPlayerValidator {
    async validateCreate(data: IMatchPlayer) {
        if(!data.matchId) {
            throw new Error("Не вказано ID матчу. Неможливо приєднатися до невідомої гри.");
        }
        
        if(typeof data.matchId !== "string" || data.matchId.trim() === "") {
            throw new Error("Некоректний формат ID матчу.");
        }
        
        if(!data.playerId) {
            throw new Error("Не вказано ID гравця. Потрібно авторизуватися.");
        }
        
        if(typeof data.playerId !== "string" || data.playerId.trim() === "") {
            throw new Error("Некоректний формат ID гравця.");
        }

        if (data.positionAtMatch) {
            if (!VALID_POSITIONS.includes(data.positionAtMatch)) {
                throw new Error(`Невідома позиція. Оберіть одну з: ${VALID_POSITIONS.join(', ')}`);
            }
        }
        
        if (data.status) {
            if (!VALID_STATUSES.includes(data.status)) {
                throw new Error(`Недопустимий статус. Дозволені статуси: ${VALID_STATUSES.join(', ')}`);
            }
        }
        
        if (data.team) {
            if (!VALID_TEAMS.includes(data.team)) {
                throw new Error("Невідома команда. Оберіть команду 'A' або 'B'.");
            }
        }
    }
    
    async validateUpdate(data: Partial<IMatchPlayer>) {
        if (Object.keys(data).length === 0) {
            throw new Error("Не передано жодних даних для оновлення");
        }
        
        if(data.matchId !== undefined) {
            if(!data.matchId) {
                throw new Error("Не вказано ID матчу. Неможливо приєднатися до невідомої гри.");
            }

            if(typeof data.matchId !== "string" || data.matchId.trim() === "") {
                throw new Error("Некоректний формат ID матчу.");
            }
        }
        
        if(data.playerId !== undefined) {
            if(!data.playerId) {
                throw new Error("Не вказано ID гравця. Потрібно авторизуватися.");
            }

            if(typeof data.playerId !== "string" || data.playerId.trim() === "") {
                throw new Error("Некоректний формат ID гравця.");
            }
        }
        
      
        if (data.positionAtMatch && !VALID_POSITIONS.includes(data.positionAtMatch)) {
            throw new Error(`Невідома позиція. Оберіть одну з: ${VALID_POSITIONS.join(', ')}`);
        }
           

        if (data.status && !VALID_STATUSES.includes(data.status)) {
            throw new Error(`Недопустимий статус. Дозволені статуси: ${VALID_STATUSES.join(', ')}`);
        }
        
        
        if (data.team && !VALID_TEAMS.includes(data.team)) {
            throw new Error("Невідома команда. Оберіть команду 'A' або 'B'.");
        }
    }

    async validateId(id: string) {
        if(!id || typeof id !== "string" || id.trim() === "") {
            throw new Error("Некоректний ID. Очікується рядок (UUID).");
        }
    }
}