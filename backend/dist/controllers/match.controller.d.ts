import { Request, Response } from "express";
import { IMatchService } from "../domain/match/match.service.interface";
declare class MatchController {
    private matchService;
    constructor(matchService: IMatchService);
    create(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getMatch(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    updateMatch(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    deleteMatch(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    updateStatus(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getAllMatches(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
export default MatchController;
//# sourceMappingURL=match.controller.d.ts.map