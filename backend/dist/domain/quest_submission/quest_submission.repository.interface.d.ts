import { SubmissionStatus } from "../enums/submission-status.enum";
import { IQuestSubmission } from "./quest_submission.interface";
export interface IQuestSubmissionRepository {
    create(data: IQuestSubmission): Promise<IQuestSubmission>;
    findByUserId(userId: string): Promise<IQuestSubmission[]>;
    findById(id: string): Promise<IQuestSubmission | null>;
    updateStatus(id: string, status: SubmissionStatus, feedback?: string, reviewedBy?: string): Promise<IQuestSubmission>;
    addReward(userId: string, amount: number): Promise<any>;
}
//# sourceMappingURL=quest_submission.repository.interface.d.ts.map