import { IQuest } from "./quest.interface";

export interface IQuestValidator {
    validateCreate(data: IQuest): Promise<void>;
}
