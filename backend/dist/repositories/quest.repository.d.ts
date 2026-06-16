import { IQuest } from "../domain/quest/quest.interface";
import { IQuestRepository } from "../domain/quest/quest.repository.interface";
import { UserLevel } from "../domain/enums/user-level.enum";
export declare class QuestRepository implements IQuestRepository {
    create(data: IQuest): Promise<{
        id: any;
        title: any;
        description: any;
        videoUrl: any;
        minLevel: any;
        maxLevel: any;
        ratingReward: any;
        createdAt: any;
        requiredQuestId: any;
        isCompleted: boolean;
        isPending: boolean;
        isLocked: boolean;
        submissionStatus: any;
    }>;
    findByLevel(level: UserLevel, userId: string): Promise<{
        id: any;
        title: any;
        description: any;
        videoUrl: any;
        minLevel: any;
        maxLevel: any;
        ratingReward: any;
        createdAt: any;
        requiredQuestId: any;
        isCompleted: boolean;
        isPending: boolean;
        isLocked: boolean;
        submissionStatus: any;
    }[]>;
    findById(id: string): Promise<{
        id: any;
        title: any;
        description: any;
        videoUrl: any;
        minLevel: any;
        maxLevel: any;
        ratingReward: any;
        createdAt: any;
        requiredQuestId: any;
        isCompleted: boolean;
        isPending: boolean;
        isLocked: boolean;
        submissionStatus: any;
    } | null>;
    addReward(userId: string, amount: number): Promise<any>;
}
//# sourceMappingURL=quest.repository.d.ts.map