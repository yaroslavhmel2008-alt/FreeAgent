import { MatchStatus } from "../enums/match-status.enum";
export interface IMatch {
    date: Date;
    maxPlayers: number;
    pricePerPlayer: number;
    pitchId: string;
    createdBy?: string;
    status?: MatchStatus;
    minRating?: number;
    readonly id?: string;
}
//# sourceMappingURL=match.interface.d.ts.map