import {Request, Response} from 'express';
import { IMatchPlayerService } from "../domain/match_player/match_player.service.interface";
import { IMatchService } from "../domain/match/match.service.interface";


class MatchPlayerController {
    constructor(
         private matchPlayerService: IMatchPlayerService,
         private matchService: IMatchService
    ) {}

    async joinMatch(req: Request, res: Response) {
        try {
            const data = req.body;

            const joinMatch = await this.matchPlayerService.createMatchPlayer(data);
            
            return res.status(201).json({
                success: true,
                data: joinMatch,
            })

        } catch (error: any){
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    } 


    async getMatchPlayers(req: Request, res: Response) {
        try {
            const matchId = req.params.id as string;
            
            const getMatchPlayer = await this.matchPlayerService.getPlayersByMatch(matchId);

            return res.status(200).json({
                success: true,
                data: getMatchPlayer
            })


        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async getPlayerMatches(req: Request, res: Response) {
        try {
            const playerId = req.params.id as string;

            const mySchedule = await this.matchService.getSchedule(playerId);

            return res.status(200).json({
                success: true,
                data: mySchedule,
            })


        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async getOne(req: Request, res: Response) {
        try {
            const id = req.params.id as string; 
            
            const ticket = await this.matchPlayerService.getOne(id);

            return res.status(200).json({
                success: true,
                data: ticket
            });

        } catch (error: any) {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const id = req.params.id as string;
            const data = req.body;

            const update = await this.matchPlayerService.updateMatchPlayer(id, data);

            return res.status(200).json({
                success: true,
                data: update
            })

        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async leaveMatch(req: Request, res: Response) {
        try {
            const playerId = req.params.id as string;

            const leaveMatch = await this.matchPlayerService.deleteMatchPlayer(playerId)
    
            return res.status(200).json({
                success: true,
                data: leaveMatch
            })

        } catch(error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }
}

export default MatchPlayerController;
