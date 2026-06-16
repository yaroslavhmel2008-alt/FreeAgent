import { PlayerPosition } from "../enums/player-position.enum";
import { TicketStatus } from "../enums/ticket-status.enum";
import { IMatchPlayer } from "./match_player.interface";

export class MatchPlayer implements IMatchPlayer {
    constructor(
        public matchId: string,
        public playerId: string,
        public status: TicketStatus,
        public positionAtMatch?: PlayerPosition,
        public team?: string,
        readonly id?: string,
        public createdAt?: Date
    ) {}
}
