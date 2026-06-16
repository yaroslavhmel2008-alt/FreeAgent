import { IPitch } from "../domain/pitch/pitch.interface";
import { IPitchService } from "../domain/pitch/pitch.service.interface";
import { IPitchValidator } from "../domain/pitch/pitch.validator.interface";
import { IPitchRepository } from "../domain/pitch/pitch.repository.interface";
export declare class PitchService implements IPitchService {
    private pitchValidator;
    private pitchRepository;
    constructor(pitchValidator: IPitchValidator, pitchRepository: IPitchRepository);
    createPitch(data: IPitch): Promise<any>;
    updatePitch(id: string, data: Partial<IPitch>): Promise<any>;
    getPitch(id: string): Promise<any>;
    deletePitch(id: string): Promise<any>;
    getAllPitches(): Promise<any[]>;
}
//# sourceMappingURL=pitch.service.d.ts.map