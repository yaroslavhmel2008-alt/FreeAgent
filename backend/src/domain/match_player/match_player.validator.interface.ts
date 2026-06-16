import { IMatchPlayer } from "./match_player.interface";

export interface IMatchPlayerValidator {
    validateCreate(data: IMatchPlayer): Promise<void>;
    validateUpdate(data: Partial<IMatchPlayer>): Promise<void>;
    validateId(id: string): Promise<void>;
}
