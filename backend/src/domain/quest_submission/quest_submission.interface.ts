import { SubmissionStatus } from "../enums/submission-status.enum";

export interface IQuestSubmission {
    readonly id?: string;
    questId: string;
    userId: string;
    videoUrl: string;
    status: SubmissionStatus;
    feedback?: string;
    reviewedBy?: string;
    reviewedAt?: Date;
    createdAt?: Date;
}