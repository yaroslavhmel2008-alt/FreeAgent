import { PlayerPosition } from "../enums/player-position.enum";
import { TicketStatus } from "../enums/ticket-status.enum";
import { IMatchPlayer } from "./match_player.interface";
export declare class MatchPlayer implements IMatchPlayer {
    matchId: string;
    playerId: string;
    status: TicketStatus;
    positionAtMatch?: PlayerPosition | undefined;
    team?: string | undefined;
    readonly id?: string | undefined;
    createdAt?: Date | undefined;
    constructor(matchId: string, playerId: string, status: TicketStatus, positionAtMatch?: PlayerPosition | undefined, team?: string | undefined, id?: string | undefined, createdAt?: Date | undefined);
}
//# sourceMappingURL=match_player.entity.d.ts.map