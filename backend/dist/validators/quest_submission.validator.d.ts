import { IQuestSubmission } from "../domain/quest_submission/quest_submission.interface";
import { IQuestSubmissionValidator } from "../domain/quest_submission/quest_submission.validator.interface";
export declare class QuestSubmissionValidator implements IQuestSubmissionValidator {
    validateCreate(data: IQuestSubmission): Promise<void>;
    validateReview(data: Partial<IQuestSubmission>): Promise<void>;
}
//# sourceMappingURL=quest_submission.validator.d.ts.map