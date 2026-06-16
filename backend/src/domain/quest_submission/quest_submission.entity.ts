import { SubmissionStatus } from "../enums/submission-status.enum";
import { IQuestSubmission } from "./quest_submission.interface";

export class QuestSubmission implements IQuestSubmission {
    constructor(
        public questId: string,
        public userId: string,
        public videoUrl: string,
        public status: SubmissionStatus,
        readonly id?: string,
        public feedback?: string,
        public reviewedBy?: string,
        public reviewedAt?: Date,
        public createdAt?: Date
    ) {}
}
