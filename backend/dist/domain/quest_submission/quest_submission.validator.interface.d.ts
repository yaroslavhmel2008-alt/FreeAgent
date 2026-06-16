import { IQuestSubmission } from "./quest_submission.interface";
export interface IQuestSubmissionValidator {
    validateCreate(data: IQuestSubmission): Promise<void>;
    validateReview(data: Partial<IQuestSubmission>): Promise<void>;
}
//# sourceMappingURL=quest_submission.validator.interface.d.ts.map