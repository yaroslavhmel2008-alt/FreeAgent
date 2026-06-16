"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MatchPlayerController {
    constructor(matchPlayerService, matchService) {
        this.matchPlayerService = matchPlayerService;
        this.matchService = matchService;
    }
    async joinMatch(req, res) {
        try {
            const data = req.body;
            const joinMatch = await this.matchPlayerService.createMatchPlayer(data);
            return res.status(201).json({
                success: true,
                data: joinMatch,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async getMatchPlayers(req, res) {
        try {
            const matchId = req.params.id;
            const getMatchPlayer = await this.matchPlayerService.getPlayersByMatch(matchId);
            return res.status(200).json({
                success: true,
                data: getMatchPlayer
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async getPlayerMatches(req, res) {
        try {
            const playerId = req.params.id;
            const mySchedule = await this.matchService.getSchedule(playerId);
            return res.status(200).json({
                success: true,
                data: mySchedule,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async getOne(req, res) {
        try {
            const id = req.params.id;
            const ticket = await this.matchPlayerService.getOne(id);
            return res.status(200).json({
                success: true,
                data: ticket
            });
        }
        catch (error) {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }
    }
    async update(req, res) {
        try {
            const id = req.params.id;
            const data = req.body;
            const update = await this.matchPlayerService.updateMatchPlayer(id, data);
            return res.status(200).json({
                success: true,
                data: update
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async leaveMatch(req, res) {
        try {
            const playerId = req.params.id;
            const leaveMatch = await this.matchPlayerService.deleteMatchPlayer(playerId);
            return res.status(200).json({
                success: true,
                data: leaveMatch
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}
exports.default = MatchPlayerController;
//# sourceMappingURL=match_player.controller.js.map