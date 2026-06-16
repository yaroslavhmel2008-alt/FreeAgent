import { IMatchPlayer } from "../domain/match_player/match_player.interface";
import { IMatchPlayerValidator } from "../domain/match_player/match_player.validator.interface";
export declare class MatchPlayerValidator implements IMatchPlayerValidator {
    validateCreate(data: IMatchPlayer): Promise<void>;
    validateUpdate(data: Partial<IMatchPlayer>): Promise<void>;
    validateId(id: string): Promise<void>;
}
//# sourceMappingURL=match_player.validator.d.ts.map