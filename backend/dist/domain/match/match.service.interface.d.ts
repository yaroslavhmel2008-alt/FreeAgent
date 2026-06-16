import { MatchStatus } from "../enums/match-status.enum";
export interface IMatchService {
    getSchedule(playerId: string): Promise<any>;
    createMatch(data: any): Promise<any>;
    updateMatch(id: string, data: any): Promise<any>;
    getMatch(id: string): Promise<any>;
    deleteMatch(id: string): Promise<any>;
    updateStatus(matchId: string, status: MatchStatus, userId: string): Promise<any>;
    getAllMatches(status?: string): Promise<any>;
}
//# sourceMappingURL=match.service.interface.d.ts.map