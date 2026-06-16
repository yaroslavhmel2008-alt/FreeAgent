import { SubmissionStatus } from "../enums/submission-status.enum";
import { IQuestSubmission } from "./quest_submission.interface";
export declare class QuestSubmission implements IQuestSubmission {
    questId: string;
    userId: string;
    videoUrl: string;
    status: SubmissionStatus;
    readonly id?: string | undefined;
    feedback?: string | undefined;
    reviewedBy?: string | undefined;
    reviewedAt?: Date | undefined;
    createdAt?: Date | undefined;
    constructor(questId: string, userId: string, videoUrl: string, status: SubmissionStatus, id?: string | undefined, feedback?: string | undefined, reviewedBy?: string | undefined, reviewedAt?: Date | undefined, createdAt?: Date | undefined);
}
//# sourceMappingURL=quest_submission.entity.d.ts.map