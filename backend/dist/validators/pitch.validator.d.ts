import { IPitch } from "../domain/pitch/pitch.interface";
import { IPitchValidator } from "../domain/pitch/pitch.validator.interface";
export declare class PitchValidator implements IPitchValidator {
    validateCreate(data: IPitch): Promise<void>;
    validateUpdate(data: Partial<IPitch>): Promise<void>;
    validateId(id: string): Promise<void>;
}
//# sourceMappingURL=pitch.validator.d.ts.map