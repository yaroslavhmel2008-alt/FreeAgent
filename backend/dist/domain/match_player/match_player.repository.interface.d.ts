import { IMatchPlayer } from "./match_player.interface";
export interface IMatchPlayerRepository {
    findPlayersByMatchId(matchId: string): Promise<any>;
    findById(id: string): Promise<any>;
    findByPlayerAndMatch(userId: string, matchId: string): Promise<any>;
    createMatchPlayer(matchPlayer: IMatchPlayer): Promise<any>;
    updateMatchPlayer(id: string, matchPlayer: Partial<IMatchPlayer>): Promise<any>;
    deleteMatchPlayer(id: string): Promise<any>;
    deleteByUserAndMatch(userId: string, matchId: string): Promise<any>;
    updateIsPaid(id: string): Promise<any>;
    delete(userId: string, matchId: string): Promise<any>;
}
//# sourceMappingURL=match_player.repository.interface.d.ts.map