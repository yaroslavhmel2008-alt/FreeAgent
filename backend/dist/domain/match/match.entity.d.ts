import { MatchStatus } from "../enums/match-status.enum";
import { IMatch } from "./match.interface";
export declare class Match implements IMatch {
    date: Date;
    maxPlayers: number;
    pricePerPlayer: number;
    pitchId: string;
    createdBy?: string | undefined;
    status?: MatchStatus | undefined;
    minRating?: number | undefined;
    readonly id?: string | undefined;
    constructor(date: Date, maxPlayers: number, pricePerPlayer: number, pitchId: string, createdBy?: string | undefined, status?: MatchStatus | undefined, minRating?: number | undefined, id?: string | undefined);
}
//# sourceMappingURL=match.entity.d.ts.map