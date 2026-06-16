import { UserLevel } from "../enums/user-level.enum";
import { IQuest } from "./quest.interface";
export declare class Quest implements IQuest {
    title: string;
    description: string;
    minLevel: UserLevel;
    maxLevel: UserLevel;
    ratingReward: number;
    readonly id?: string;
    videoUrl?: string;
    createdAt?: Date;
    requiredQuestId?: string;
    constructor(data: IQuest);
}
//# sourceMappingURL=quest.entity.d.ts.map