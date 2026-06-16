import { IQuestSubmission } from "../domain/quest_submission/quest_submission.interface";
import { IQuestSubmissionRepository } from "../domain/quest_submission/quest_submission.repository.interface";
import { SubmissionStatus } from "../domain/enums/submission-status.enum";
export declare class QuestSubmissionRepository implements IQuestSubmissionRepository {
    create(data: IQuestSubmission): Promise<{
        id: any;
        questId: any;
        userId: any;
        videoUrl: any;
        status: any;
        feedback: any;
        reviewedBy: any;
        reviewedAt: any;
        createdAt: any;
    }>;
    findByUserId(userId: string): Promise<{
        id: any;
        questId: any;
        userId: any;
        videoUrl: any;
        status: any;
        feedback: any;
        reviewedBy: any;
        reviewedAt: any;
        createdAt: any;
    }[]>;
    findById(id: string): Promise<{
        id: any;
        questId: any;
        userId: any;
        videoUrl: any;
        status: any;
        feedback: any;
        reviewedBy: any;
        reviewedAt: any;
        createdAt: any;
    } | null>;
    updateStatus(id: string, status: SubmissionStatus, feedback?: string, reviewedBy?: string): Promise<{
        id: any;
        questId: any;
        userId: any;
        videoUrl: any;
        status: any;
        feedback: any;
        reviewedBy: any;
        reviewedAt: any;
        createdAt: any;
    }>;
    addReward(userId: string, amount: number): Promise<any>;
}
//# sourceMappingURL=quest_submission.repository.d.ts.map