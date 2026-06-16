"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PitchService = void 0;
const pitch_entity_1 = require("../domain/pitch/pitch.entity");
class PitchService {
    constructor(pitchValidator, pitchRepository) {
        this.pitchValidator = pitchValidator;
        this.pitchRepository = pitchRepository;
    }
    async createPitch(data) {
        await this.pitchValidator.validateCreate(data);
        const newPitch = new pitch_entity_1.Pitch(data.name, data.address, data.price, data.rating);
        const savedPitch = await this.pitchRepository.createPitch(newPitch);
        return savedPitch;
    }
    async updatePitch(id, data) {
        await this.pitchValidator.validateId(id);
        await this.pitchValidator.validateUpdate(data);
        const PitchInDb = await this.pitchRepository.findById(id);
        if (!PitchInDb) {
            throw new Error("Поле не знайдено");
        }
        const updatePitch = new pitch_entity_1.Pitch(data.name || PitchInDb.name, data.address || PitchInDb.address, data.price || PitchInDb.price, data.rating || PitchInDb.rating);
        const result = await this.pitchRepository.updatePitch(id, updatePitch);
        return result;
    }
    async getPitch(id) {
        await this.pitchValidator.validateId(id);
        const PitchInDb = await this.pitchRepository.findById(id);
        if (!PitchInDb) {
            throw new Error("Поле не знайдено в базі даних");
        }
        return PitchInDb;
    }
    async deletePitch(id) {
        await this.pitchValidator.validateId(id);
        const PitchInDb = await this.pitchRepository.findById(id);
        if (!PitchInDb) {
            throw new Error("Поля не існує");
        }
        const result = await this.pitchRepository.deletePitch(id);
        return result;
    }
    async getAllPitches() {
        return await this.pitchRepository.getAll();
    }
}
exports.PitchService = PitchService;
//# sourceMappingURL=pitch.service.js.map