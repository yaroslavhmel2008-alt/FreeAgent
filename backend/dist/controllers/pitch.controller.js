"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PitchController {
    constructor(pitchService) {
        this.pitchService = pitchService;
    }
    async create(req, res) {
        try {
            const data = req.body;
            const pitchCreate = await this.pitchService.createPitch(data);
            return res.status(200).json({
                success: true,
                data: pitchCreate
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async getPitch(req, res) {
        try {
            const PitchId = req.params.id;
            const getPitch = await this.pitchService.getPitch(PitchId);
            return res.status(200).json({
                success: true,
                data: getPitch
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async updatePitch(req, res) {
        try {
            const PitchId = req.params.id;
            const data = req.body;
            const updatePitch = await this.pitchService.updatePitch(PitchId, data);
            return res.status(200).json({
                success: true,
                data: updatePitch
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async deletePitch(req, res) {
        try {
            const PitchId = req.params.id;
            const deletePitch = await this.pitchService.deletePitch(PitchId);
            return res.status(200).json({
                success: true,
                data: deletePitch
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async getAllPitches(req, res) {
        try {
            const pitches = await this.pitchService.getAllPitches();
            return res.status(200).json({
                success: true,
                data: pitches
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
exports.default = PitchController;
//# sourceMappingURL=pitch.controller.js.map