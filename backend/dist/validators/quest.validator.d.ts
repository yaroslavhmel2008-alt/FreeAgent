import { IQuest } from "../domain/quest/quest.interface";
import { IQuestValidator } from "../domain/quest/quest.validator.interface";
export declare class QuestValidator implements IQuestValidator {
    validateCreate(data: IQuest): Promise<void>;
}
//# sourceMappingURL=quest.validator.d.ts.map