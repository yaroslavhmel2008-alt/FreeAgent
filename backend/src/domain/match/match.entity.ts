import { MatchStatus } from "../enums/match-status.enum";
import { IMatch } from "./match.interface";

export class Match implements IMatch {
    constructor(
        public date: Date,
        public maxPlayers: number,
        public pricePerPlayer: number,
        public pitchId: string,
        public createdBy?: string,
        public status?: MatchStatus,
        public minRating?: number,
        public duration?: number,
        readonly id?: string,
    ) {}
}
