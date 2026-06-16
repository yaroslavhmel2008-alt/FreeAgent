import { IPitch } from "./pitch.interface";
export interface IPitchValidator {
    validateCreate(data: IPitch): Promise<void>;
    validateUpdate(data: Partial<IPitch>): Promise<void>;
    validateId(id: string): Promise<void>;
}
//# sourceMappingURL=pitch.validator.interface.d.ts.map