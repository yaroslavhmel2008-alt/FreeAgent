import { Match } from "../domain/match/match.entity";
import { IMatchRepository } from "../domain/match/match.repository.interface";
export declare class MatchRepository implements IMatchRepository {
    findMatchesByPlayerId(playerId: string): Promise<{
        playerStatus: any;
        positionAtMatch: any;
        team: any;
        id: any;
        date: any;
        maxPlayers: any;
        pricePerPlayer: any;
        pitchId: any;
        createdBy: any;
        status: any;
        minRating: any;
    }[]>;
    getById(id: string): Promise<{
        id: any;
        date: any;
        maxPlayers: any;
        pricePerPlayer: any;
        pitchId: any;
        createdBy: any;
        status: any;
        minRating: any;
    } | null>;
    createMatch(match: Match): Promise<{
        id: any;
        date: any;
        maxPlayers: any;
        pricePerPlayer: any;
        pitchId: any;
        createdBy: any;
        status: any;
        minRating: any;
    }>;
    updateMatch(id: string, match: Match): Promise<{
        id: any;
        date: any;
        maxPlayers: any;
        pricePerPlayer: any;
        pitchId: any;
        createdBy: any;
        status: any;
        minRating: any;
    }>;
    deleteMatch(id: string): Promise<{
        id: any;
        date: any;
        maxPlayers: any;
        pricePerPlayer: any;
        pitchId: any;
        createdBy: any;
        status: any;
        minRating: any;
    }>;
    updateStatus(id: string, status: string): Promise<{
        id: any;
        date: any;
        maxPlayers: any;
        pricePerPlayer: any;
        pitchId: any;
        createdBy: any;
        status: any;
        minRating: any;
    }>;
    getAll(status?: string): Promise<{
        id: any;
        date: any;
        maxPlayers: any;
        pricePerPlayer: any;
        pitchId: any;
        createdBy: any;
        status: any;
        minRating: any;
    }[]>;
    findById(matchId: string): Promise<any>;
}
//# sourceMappingURL=match.repository.d.ts.map