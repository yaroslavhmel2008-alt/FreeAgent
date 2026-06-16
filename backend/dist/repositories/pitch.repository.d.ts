import { Pitch } from "../domain/pitch/pitch.entity";
import { IPitchRepository } from "../domain/pitch/pitch.repository.interface";
export declare class PitchRepository implements IPitchRepository {
    findById(id: string): Promise<any>;
    createPitch(data: Pitch): Promise<any>;
    updatePitch(id: string, data: Pitch): Promise<any>;
    deletePitch(id: string): Promise<any>;
    getAll(): Promise<any[]>;
}
//# sourceMappingURL=pitch.repository.d.ts.map