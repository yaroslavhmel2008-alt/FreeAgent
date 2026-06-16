import { Request, Response } from "express";
import { IMatchService } from "../domain/match/match.service.interface";

class MatchController {
    constructor(private matchService: IMatchService) {}

    async create(req: Request, res: Response) {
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
    
        } catch(error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async getMatch(req: Request, res: Response) {
        try {
            const MatchId = req.params.id as string;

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
            })

        } catch(error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async updateMatch(req: Request, res: Response) {
        try {
            const data = req.body;
            const MatchId = req.params.id as string;

            const updateMatch = await this.matchService.updateMatch(MatchId, data);

            return res.status(200).json({
                success: true,
                data: updateMatch,
            })

        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async deleteMatch(req: Request, res: Response) {
        try {
            const MatchId = req.params.id as string;

            const deleteMatch = await this.matchService.deleteMatch(MatchId);

            return res.status(200).json({
                success: true,
                data: deleteMatch,
            })

        } catch(error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async updateStatus(req: Request, res: Response) {
        try {
            const matchId = String(req.params.id);
            const { status } = req.body;
            const userId = req.user.id;
    
            const match = await this.matchService.updateStatus(matchId, status, userId);
    
            return res.status(200).json({
                success: true,
                data: match,
            });
        } catch(error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async getAllMatches(req: Request, res: Response) {
        try {
            const status = req.query.status as string | undefined;
            const matches = await this.matchService.getAllMatches(status);

            return res.status(200).json({
                success: true,
                data: matches,
            });
        } catch(error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

export default MatchController;
