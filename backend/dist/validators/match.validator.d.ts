import { IMatch } from "../domain/match/match.interface";
import { IMatchValidator } from "../domain/match/match.validator.interface";
export declare class MatchValidator implements IMatchValidator {
    validateCreate(data: IMatch): Promise<void>;
    validateUpdate(data: Partial<IMatch>): Promise<void>;
    validateId(id: string): Promise<void>;
}
//# sourceMappingURL=match.validator.d.ts.map