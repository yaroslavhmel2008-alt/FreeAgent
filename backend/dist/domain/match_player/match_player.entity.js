"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchPlayer = void 0;
class MatchPlayer {
    constructor(matchId, playerId, status, positionAtMatch, team, id, createdAt) {
        this.matchId = matchId;
        this.playerId = playerId;
        this.status = status;
        this.positionAtMatch = positionAtMatch;
        this.team = team;
        this.id = id;
        this.createdAt = createdAt;
    }
}
exports.MatchPlayer = MatchPlayer;
//# sourceMappingURL=match_player.entity.js.map