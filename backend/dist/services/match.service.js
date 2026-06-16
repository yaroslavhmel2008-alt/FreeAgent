"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchService = void 0;
const match_entity_1 = require("../domain/match/match.entity");
const match_status_enum_1 = require("../domain/enums/match-status.enum");
class MatchService {
    constructor(matchRepository, matchValidator, pitchRepository) {
        this.matchRepository = matchRepository;
        this.matchValidator = matchValidator;
        this.pitchRepository = pitchRepository;
    }
    async getSchedule(playerId) {
        const schedule = await this.matchRepository.findMatchesByPlayerId(playerId);
        if (!schedule || schedule.length === 0) {
            return [];
        }
        return schedule;
    }
    async createMatch(data) {
        await this.matchValidator.validateCreate(data);
        const pitchInDb = await this.pitchRepository.findById(String(data.pitchId));
        if (!pitchInDb) {
            throw new Error("Обране футбольне поле не існує");
        }
        const newMatch = new match_entity_1.Match(data.date, data.maxPlayers, data.pricePerPlayer, data.pitchId, data.createdBy, match_status_enum_1.MatchStatus.OPEN, data.minRating);
        const createMatch = await this.matchRepository.createMatch(newMatch);
        return createMatch;
    }
    async updateMatch(id, data) {
        const MatchInDb = await this.matchRepository.getById(id);
        if (data.pitchId) {
            const pitchExists = await this.pitchRepository.findById(String(data.pitchId));
            if (!pitchExists) {
                throw new Error("Нове обране футбольне поле не існує");
            }
        }
        if (!MatchInDb) {
            throw new Error("Матч не знайдено");
        }
        await this.matchValidator.validateUpdate(data);
        const newMatch = new match_entity_1.Match(data.date || MatchInDb.date, data.maxPlayers || MatchInDb.max_players, data.pricePerPlayer || MatchInDb.price_per_player, data.pitchId || MatchInDb.pitch_id);
        const updateMatch = await this.matchRepository.updateMatch(id, newMatch);
        return updateMatch;
    }
    async getMatch(id) {
        await this.matchValidator.validateId(id);
        const MatchInDb = await this.matchRepository.getById(id);
        if (!MatchInDb) {
            throw new Error("Матч не знайдено");
        }
        return MatchInDb;
    }
    async deleteMatch(id) {
        await this.matchValidator.validateId(id);
        const MatchInDb = await this.matchRepository.getById(id);
        if (!MatchInDb) {
            throw new Error("Матч не знайдено");
        }
        const deleteMatch = await this.matchRepository.deleteMatch(id);
        return deleteMatch;
    }
    async updateStatus(id, status, userId) {
        const match = await this.matchRepository.getById(id);
        if (!match) {
            throw new Error("Матч не знайдено.");
        }
        if (match.created_by !== userId) {
            throw new Error("Тільки організатор може змінювати статус матчу.");
        }
        const allowedTransitions = {
            [match_status_enum_1.MatchStatus.OPEN]: [match_status_enum_1.MatchStatus.FULL],
            [match_status_enum_1.MatchStatus.FULL]: [match_status_enum_1.MatchStatus.STARTED],
            [match_status_enum_1.MatchStatus.STARTED]: [match_status_enum_1.MatchStatus.ENDED],
        };
        const allowed = allowedTransitions[match.status] || [];
        if (!allowed.includes(status)) {
            throw new Error(`Неможливо змінити статус з '${match.status}' на '${status}'.`);
        }
        return await this.matchRepository.updateStatus(id, status);
    }
    async getAllMatches(status) {
        return await this.matchRepository.getAll(status);
    }
}
exports.MatchService = MatchService;
//# sourceMappingURL=match.service.js.map