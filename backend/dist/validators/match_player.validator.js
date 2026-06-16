"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchPlayerValidator = void 0;
const VALID_POSITIONS = ['GK', 'CB', 'LB', 'RB', 'CM', 'ST'];
const VALID_STATUSES = ['Registered', 'Declined', 'Played', 'No-Show'];
const VALID_TEAMS = ['A', 'B'];
class MatchPlayerValidator {
    async validateCreate(data) {
        if (!data.matchId) {
            throw new Error("Не вказано ID матчу. Неможливо приєднатися до невідомої гри.");
        }
        if (typeof data.matchId !== "string" || data.matchId.trim() === "") {
            throw new Error("Некоректний формат ID матчу.");
        }
        if (!data.playerId) {
            throw new Error("Не вказано ID гравця. Потрібно авторизуватися.");
        }
        if (typeof data.playerId !== "string" || data.playerId.trim() === "") {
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
    async validateUpdate(data) {
        if (Object.keys(data).length === 0) {
            throw new Error("Не передано жодних даних для оновлення");
        }
        if (data.matchId !== undefined) {
            if (!data.matchId) {
                throw new Error("Не вказано ID матчу. Неможливо приєднатися до невідомої гри.");
            }
            if (typeof data.matchId !== "string" || data.matchId.trim() === "") {
                throw new Error("Некоректний формат ID матчу.");
            }
        }
        if (data.playerId !== undefined) {
            if (!data.playerId) {
                throw new Error("Не вказано ID гравця. Потрібно авторизуватися.");
            }
            if (typeof data.playerId !== "string" || data.playerId.trim() === "") {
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
    async validateId(id) {
        if (!id || typeof id !== "string" || id.trim() === "") {
            throw new Error("Некоректний ID. Очікується рядок (UUID).");
        }
    }
}
exports.MatchPlayerValidator = MatchPlayerValidator;
//# sourceMappingURL=match_player.validator.js.map