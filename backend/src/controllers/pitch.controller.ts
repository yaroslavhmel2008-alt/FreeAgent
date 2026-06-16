import { Request, Response } from "express";
import { IPitchService } from "../domain/pitch/pitch.service.interface";

class PitchController {
    constructor(private pitchService: IPitchService) {}

    async create(req: Request, res: Response) {
        try {
            const data = req.body;
            
            const pitchCreate = await this.pitchService.createPitch(data);

            return res.status(200).json({
                success: true,
                data: pitchCreate
            })

        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }  
    
    async getPitch(req: Request, res: Response) {
        try {
            const PitchId = req.params.id as string;

            const getPitch = await this.pitchService.getPitch(PitchId)


            return res.status(200).json({
                success: true,
                data: getPitch
            })

        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async updatePitch(req: Request, res: Response) {
        try {
            const PitchId = req.params.id as string;
            const data = req.body;
            
            const updatePitch = await this.pitchService.updatePitch(PitchId, data);


            return res.status(200).json({
                success: true,
                data: updatePitch
            })

        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async deletePitch(req: Request, res: Response) {
        try {
            const PitchId = req.params.id as string;
            
            const deletePitch = await this.pitchService.deletePitch(PitchId)


            return res.status(200).json({
                success: true,
                data: deletePitch
            })

        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async getAllPitches(req: Request, res: Response) {
        try {
            const pitches = await this.pitchService.getAllPitches();

            return res.status(200).json({
                success: true,
                data: pitches
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

export default PitchController;
