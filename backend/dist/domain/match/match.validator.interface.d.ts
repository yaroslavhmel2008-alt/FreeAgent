import { IMatch } from "./match.interface";
export interface IMatchValidator {
    validateCreate(data: IMatch): Promise<void>;
    validateUpdate(data: Partial<IMatch>): Promise<void>;
    validateId(id: string): Promise<void>;
}
//# sourceMappingURL=match.validator.interface.d.ts.map