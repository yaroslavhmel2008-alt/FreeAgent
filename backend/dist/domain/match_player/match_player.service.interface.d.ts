export interface IMatchPlayerService {
    createMatchPlayer(data: any): Promise<any>;
    getPlayersByMatch(matchId: string): Promise<any>;
    getOne(id: string): Promise<any>;
    updateMatchPlayer(id: string, data: any): Promise<any>;
    deleteMatchPlayer(id: string): Promise<any>;
}
//# sourceMappingURL=match_player.service.interface.d.ts.map