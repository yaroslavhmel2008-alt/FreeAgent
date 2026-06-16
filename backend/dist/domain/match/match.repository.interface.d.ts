import { Match } from "./match.entity";
export interface IMatchRepository {
    findMatchesByPlayerId(playerId: string): Promise<any>;
    getById(id: string): Promise<any>;
    createMatch(match: Match): Promise<any>;
    updateMatch(id: string, match: Match): Promise<any>;
    deleteMatch(id: string): Promise<any>;
    updateStatus(id: string, status: string): Promise<any>;
    getAll(status?: string): Promise<any[]>;
    findById(matchId: string): Promise<any>;
}
//# sourceMappingURL=match.repository.interface.d.ts.map