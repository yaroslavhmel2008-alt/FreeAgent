import { Request, Response } from 'express';
import { IMatchPlayerService } from "../domain/match_player/match_player.service.interface";
import { IMatchService } from "../domain/match/match.service.interface";
declare class MatchPlayerController {
    private matchPlayerService;
    private matchService;
    constructor(matchPlayerService: IMatchPlayerService, matchService: IMatchService);
    joinMatch(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getMatchPlayers(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getPlayerMatches(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getOne(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    update(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    leaveMatch(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
export default MatchPlayerController;
//# sourceMappingURL=match_player.controller.d.ts.map