import { IMatch } from "../domain/match/match.interface";
import { IMatchService } from "../domain/match/match.service.interface";
import { IMatchRepository } from "../domain/match/match.repository.interface";
import { IMatchValidator } from "../domain/match/match.validator.interface";
import { IPitchRepository } from "../domain/pitch/pitch.repository.interface";
import { MatchStatus } from "../domain/enums/match-status.enum";
export declare class MatchService implements IMatchService {
    private matchRepository;
    private matchValidator;
    private pitchRepository;
    constructor(matchRepository: IMatchRepository, matchValidator: IMatchValidator, pitchRepository: IPitchRepository);
    getSchedule(playerId: string): Promise<any>;
    createMatch(data: IMatch): Promise<any>;
    updateMatch(id: string, data: Partial<IMatch>): Promise<any>;
    getMatch(id: string): Promise<any>;
    deleteMatch(id: string): Promise<any>;
    updateStatus(id: string, status: MatchStatus, userId: string): Promise<any>;
    getAllMatches(status?: string): Promise<any[]>;
}
//# sourceMappingURL=match.service.d.ts.map