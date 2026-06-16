import { Pitch } from "./pitch.entity";
export interface IPitchRepository {
    findById(id: string): Promise<any>;
    createPitch(data: Pitch): Promise<any>;
    updatePitch(id: string, data: Pitch): Promise<any>;
    deletePitch(id: string): Promise<any>;
    getAll(): Promise<any[]>;
}
//# sourceMappingURL=pitch.repository.interface.d.ts.map