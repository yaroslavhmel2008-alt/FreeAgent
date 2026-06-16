import {MatchRepository} from "../repositories/match.repository";
import {MatchValidator} from "../validators/match.validator";
import {Match} from "../domain/match/match.entity";
import {IMatch} from "../domain/match/match.interface";
import {PitchRepository} from "../repositories/pitch.repository";
import { IMatchService } from "../domain/match/match.service.interface";
import { IMatchRepository } from "../domain/match/match.repository.interface";
import { IMatchValidator } from "../domain/match/match.validator.interface";
import { IPitchRepository } from "../domain/pitch/pitch.repository.interface";
import { MatchStatus } from "../domain/enums/match-status.enum";


export class MatchService implements IMatchService {
    constructor(
        private matchRepository: IMatchRepository,
        private matchValidator: IMatchValidator,
        private pitchRepository: IPitchRepository
    ) {}

    async getSchedule(playerId: string) {
        
        const schedule = await this.matchRepository.findMatchesByPlayerId(playerId);

        if (!schedule || schedule.length === 0) {
            return [];
        }

        return schedule;
    }
    
    async createMatch(data: IMatch){
        
        await this.matchValidator.validateCreate(data);

        const pitchInDb = await this.pitchRepository.findById(String(data.pitchId));
        if (!pitchInDb) {
            throw new Error("Обране футбольне поле не існує");
        }
        
        const newMatch = new Match(
            data.date,
            data.maxPlayers,
            data.pricePerPlayer,
            data.pitchId,
            data.createdBy,
            MatchStatus.OPEN,
            data.minRating,
            data.duration ?? 90,
        )
        
        const createMatch = await this.matchRepository.createMatch(newMatch);
        return createMatch;
    }
    
    async updateMatch(id: string, data: Partial<IMatch>){
        const MatchInDb = await this.matchRepository.getById(id);

        if (data.pitchId) {
            const pitchExists = await this.pitchRepository.findById(String(data.pitchId));
            if (!pitchExists) {
                throw new Error("Нове обране футбольне поле не існує");
            }
        }
        
        if (!MatchInDb){
            throw new Error("Матч не знайдено")
        }
        
        await this.matchValidator.validateUpdate(data);

        const newMatch = new Match(
            data.date || MatchInDb.date,
            data.maxPlayers || MatchInDb.max_players,
            data.pricePerPlayer || MatchInDb.price_per_player,
            data.pitchId || MatchInDb.pitch_id,
            undefined,
            undefined,
            undefined,
            (data.duration || MatchInDb.duration) ?? 90,
        )
        
        const updateMatch = await this.matchRepository.updateMatch(id, newMatch);
        return updateMatch;
    }
    
    async getMatch(id: string){
        await this.matchValidator.validateId(id);
        
        const MatchInDb = await this.matchRepository.getById(id);
        
        if (!MatchInDb){
            throw new Error("Матч не знайдено")
        }
        
        return MatchInDb;
    }
    
    async deleteMatch(id: string){
        await this.matchValidator.validateId(id);
        const MatchInDb = await this.matchRepository.getById(id);
        
        if (!MatchInDb){
            throw new Error("Матч не знайдено")
        }
        
        const deleteMatch = await this.matchRepository.deleteMatch(id);
        return deleteMatch;
    }

    async updateStatus(id: string, status: MatchStatus, userId: string) {
        const match = await this.matchRepository.getById(id);
        if (!match) {
            throw new Error("Матч не знайдено.");
        }
    
        if (match.created_by !== userId) {
            throw new Error("Тільки організатор може змінювати статус матчу.");
        }
    
        const allowedTransitions: Record<string, MatchStatus[]> = {
            [MatchStatus.OPEN]: [MatchStatus.FULL],
            [MatchStatus.FULL]: [MatchStatus.STARTED],
            [MatchStatus.STARTED]: [MatchStatus.ENDED],
        };
    
        const allowed = allowedTransitions[match.status] || [];
        if (!allowed.includes(status)) {
            throw new Error(`Неможливо змінити статус з '${match.status}' на '${status}'.`);
        }
    
        return await this.matchRepository.updateStatus(id, status);
    }

    async getAllMatches(status?: string) {
        return await this.matchRepository.getAll(status);
    }
}