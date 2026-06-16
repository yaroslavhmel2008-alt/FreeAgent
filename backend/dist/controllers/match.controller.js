"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MatchController {
    constructor(matchService) {
        this.matchService = matchService;
    }
    async create(req, res) {
        try {
            const data = {
                ...req.body,
                createdBy: req.user.id,
            };
            const createMatch = await this.matchService.createMatch(data);
            return res.status(201).json({
                success: true,
                data: createMatch,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async getMatch(req, res) {
        try {
            const MatchId = req.params.id;
            if (!MatchId) {
                return res.status(400).json({
                    success: false,
                    message: "Match ID is required"
                });
            }
            const getMatch = await this.matchService.getMatch(String(MatchId));
            return res.status(200).json({
                success: true,
                data: getMatch,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async updateMatch(req, res) {
        try {
            const data = req.body;
            const MatchId = req.params.id;
            const updateMatch = await this.matchService.updateMatch(MatchId, data);
            return res.status(200).json({
                success: true,
                data: updateMatch,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async deleteMatch(req, res) {
        try {
            const MatchId = req.params.id;
            const deleteMatch = await this.matchService.deleteMatch(MatchId);
            return res.status(200).json({
                success: true,
                data: deleteMatch,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async updateStatus(req, res) {
        try {
            const matchId = String(req.params.id);
            const { status } = req.body;
            const userId = req.user.id;
            const match = await this.matchService.updateStatus(matchId, status, userId);
            return res.status(200).json({
                success: true,
                data: match,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async getAllMatches(req, res) {
        try {
            const status = req.query.status;
            const matches = await this.matchService.getAllMatches(status);
            return res.status(200).json({
                success: true,
                data: matches,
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
exports.default = MatchController;
//# sourceMappingURL=match.controller.js.map