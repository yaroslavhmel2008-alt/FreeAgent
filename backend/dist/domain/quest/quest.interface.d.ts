import { UserLevel } from "../enums/user-level.enum";
export interface IQuest {
    readonly id?: string;
    title: string;
    description: string;
    videoUrl?: string;
    minLevel: UserLevel;
    maxLevel: UserLevel;
    ratingReward: number;
    createdAt?: Date;
    requiredQuestId?: string;
}
//# sourceMappingURL=quest.interface.d.ts.map