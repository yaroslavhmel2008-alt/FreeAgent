"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchPlayerService = void 0;
const match_player_entity_1 = require("../domain/match_player/match_player.entity");
const ticket_status_enum_1 = require("../domain/enums/ticket-status.enum");
const match_status_enum_1 = require("../domain/enums/match-status.enum");
const penalty_calculator_service_1 = require("./penalty_calculator.service");
class MatchPlayerService {
    constructor(matchPlayerValidator, matchPlayerRepository, matchRepository, userRepository, notificationService) {
        this.matchPlayerValidator = matchPlayerValidator;
        this.matchPlayerRepository = matchPlayerRepository;
        this.matchRepository = matchRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }
    async createMatchPlayer(data) {
        await this.matchPlayerValidator.validateCreate(data);
        const existingPlayer = await this.matchPlayerRepository.findByPlayerAndMatch(data.playerId, data.matchId);
        if (existingPlayer) {
            throw new Error("Ви вже зареєстровані на цей матч!");
        }
        const match = await this.matchRepository.getById(data.matchId);
        if (!match) {
            throw new Error("Матч не знайдено.");
        }
        if (match.status !== match_status_enum_1.MatchStatus.OPEN) {
            throw new Error("Не можна приєднатись до матчу який вже розпочався або завершився.");
        }
        if (match.minRating) { // ← camelCase
            const user = await this.userRepository.findById(data.playerId);
            if (!user) {
                throw new Error("Гравця не знайдено.");
            }
            if (parseFloat(user.rating) < parseFloat(match.minRating)) { // ← camelCase
                throw new Error(`Ваш рейтинг ${user.rating} нижче мінімального ${match.minRating}. Виконайте квести для підвищення рейтингу.`);
            }
        }
        const currentPlayers = await this.matchPlayerRepository.findPlayersByMatchId(data.matchId);
        if (currentPlayers.length >= match.maxPlayers) { // ← camelCase
            throw new Error("На жаль, усі місця на цей матч вже зайняті.");
        }
        const newMatchPlayer = new match_player_entity_1.MatchPlayer(data.matchId, data.playerId, ticket_status_enum_1.TicketStatus.PENDING, data.positionAtMatch, data.team);
        const savedMatchPlayer = await this.matchPlayerRepository.createMatchPlayer(newMatchPlayer);
        await this.notificationService.sendNotification(data.playerId, `Ви успішно приєднались до матчу ${new Date(match.date).toLocaleDateString()}`);
        if (currentPlayers.length + 1 >= match.maxPlayers) { // ← camelCase
            await this.matchRepository.updateStatus(data.matchId, match_status_enum_1.MatchStatus.FULL);
            await this.notificationService.sendNotification(match.createdBy, // ← camelCase
            `Ваш матч ${new Date(match.date).toLocaleDateString()} заповнений!`);
        }
        return savedMatchPlayer;
    }
    async getPlayersByMatch(matchId) {
        await this.matchPlayerValidator.validateId(matchId);
        return await this.matchPlayerRepository.findPlayersByMatchId(matchId);
    }
    async getOne(id) {
        await this.matchPlayerValidator.validateId(id);
        const ticket = await this.matchPlayerRepository.findById(id);
        if (!ticket)
            throw new Error("Запис не знайдено.");
        return ticket;
    }
    async updateMatchPlayer(id, data) {
        await this.matchPlayerValidator.validateId(id);
        await this.matchPlayerValidator.validateUpdate(data);
        const matchPlayerInDb = await this.matchPlayerRepository.findById(id);
        if (!matchPlayerInDb) {
            throw new Error("Запис про реєстрацію не знайдено.");
        }
        const newMatchPlayer = new match_player_entity_1.MatchPlayer(data.matchId || matchPlayerInDb.matchId, // ← camelCase
        data.playerId || matchPlayerInDb.playerId, // ← camelCase
        data.status || matchPlayerInDb.status, data.positionAtMatch || matchPlayerInDb.positionAtMatch, // ← camelCase
        data.team || matchPlayerInDb.team);
        return await this.matchPlayerRepository.updateMatchPlayer(id, newMatchPlayer);
    }
    async deleteMatchPlayer(id) {
        await this.matchPlayerValidator.validateId(id);
        const matchPlayerInDb = await this.matchPlayerRepository.findById(id);
        if (!matchPlayerInDb) {
            throw new Error("Не вдалося видалити: запис про реєстрацію не знайдено.");
        }
        return await this.matchPlayerRepository.deleteMatchPlayer(id);
    }
    async leaveMatch(userId, matchId) {
        // 1. Спочатку дістаємо інформацію про матч, щоб дізнатися дату його початку
        const match = await this.matchRepository.findById(matchId);
        if (!match) {
            throw new Error("Матч не знайдено");
        }
        // 2. Викликаємо наш калькулятор. Він сам порахує, скільки XP треба зняти
        const penalty = penalty_calculator_service_1.PenaltyCalculator.calculateLeavePenalty(match.date);
        // 3. Якщо гравець вийшов занадто пізно (штраф більше 0) — знімаємо рейтинг
        if (penalty > 0) {
            // Звертаємося до бази даних, щоб відняти XP
            await this.userRepository.subtractRating(userId, penalty);
            // 💡 Тут в майбутньому можна додати логіку відправки Push-повідомлення:
            // await this.notificationService.send(userId, `Штраф! Знято ${penalty} XP за пізній вихід з матчу.`);
        }
        // 4. Твій стандартний код, який фізично видаляє гравця зі списку учасників матчу
        return await this.matchPlayerRepository.delete(userId, matchId);
    }
}
exports.MatchPlayerService = MatchPlayerService;
//# sourceMappingURL=match_player.service.js.map