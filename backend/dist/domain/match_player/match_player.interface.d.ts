import { PlayerPosition } from "../enums/player-position.enum";
import { TicketStatus } from "../enums/ticket-status.enum";
export interface IMatchPlayer {
    matchId: string;
    playerId: string;
    status: TicketStatus;
    positionAtMatch?: PlayerPosition;
    team?: string;
    readonly id?: string;
    createdAt?: Date;
}
//# sourceMappingURL=match_player.interface.d.ts.map