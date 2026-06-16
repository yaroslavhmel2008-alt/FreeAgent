import { IMatchPlayer } from "../domain/match_player/match_player.interface";
import { IMatchPlayerRepository } from "../domain/match_player/match_player.repository.interface";
export declare class MatchPlayerRepository implements IMatchPlayerRepository {
    findPlayersByMatchId(matchId: string): Promise<{
        name: any;
        lastname: any;
        rating: any;
        status: any;
        positionAtMatch: any;
        team: any;
    }[]>;
    findById(id: string): Promise<{
        id: any;
        matchId: any;
        playerId: any;
        status: any;
        positionAtMatch: any;
        team: any;
        isPaid: any;
        createdAt: any;
    } | null>;
    findByPlayerAndMatch(userId: string, matchId: string): Promise<{
        id: any;
        matchId: any;
        playerId: any;
        status: any;
        positionAtMatch: any;
        team: any;
        isPaid: any;
        createdAt: any;
    } | null>;
    createMatchPlayer(matchPlayer: IMatchPlayer): Promise<{
        id: any;
        matchId: any;
        playerId: any;
        status: any;
        positionAtMatch: any;
        team: any;
        isPaid: any;
        createdAt: any;
    }>;
    updateMatchPlayer(id: string, matchPlayer: Partial<IMatchPlayer>): Promise<{
        id: any;
        matchId: any;
        playerId: any;
        status: any;
        positionAtMatch: any;
        team: any;
        isPaid: any;
        createdAt: any;
    }>;
    deleteMatchPlayer(id: string): Promise<{
        id: any;
        matchId: any;
        playerId: any;
        status: any;
        positionAtMatch: any;
        team: any;
        isPaid: any;
        createdAt: any;
    }>;
    deleteByUserAndMatch(userId: string, matchId: string): Promise<{
        id: any;
        matchId: any;
        playerId: any;
        status: any;
        positionAtMatch: any;
        team: any;
        isPaid: any;
        createdAt: any;
    } | null>;
    updateIsPaid(id: string): Promise<{
        id: any;
        matchId: any;
        playerId: any;
        status: any;
        positionAtMatch: any;
        team: any;
        isPaid: any;
        createdAt: any;
    }>;
    delete(userId: string, matchId: string): Promise<any>;
}
//# sourceMappingURL=match_player.repository.d.ts.map