import { Request, Response } from "express";
import { IPitchService } from "../domain/pitch/pitch.service.interface";
declare class PitchController {
    private pitchService;
    constructor(pitchService: IPitchService);
    create(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getPitch(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    updatePitch(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    deletePitch(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getAllPitches(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
export default PitchController;
//# sourceMappingURL=pitch.controller.d.ts.map