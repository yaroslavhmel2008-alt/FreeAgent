import { SubmissionStatus } from "../enums/submission-status.enum";
import { IQuestSubmission } from "./quest_submission.interface";

export interface IQuestSubmissionService {
    submitQuest(data: IQuestSubmission): Promise<IQuestSubmission>;
    reviewSubmission(id: string, status: SubmissionStatus, feedback: string, reviewedBy: string): Promise<IQuestSubmission>;
    getUserSubmissions(userId: string): Promise<IQuestSubmission[]>;
    getAllSubmissions(): Promise<any[]>;
}
