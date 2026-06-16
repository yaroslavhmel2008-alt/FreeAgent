import { IQuest } from "./quest.interface";
export interface IQuestService {
    createQuest(data: IQuest): Promise<IQuest>;
    getQuestsForUser(userId: string): Promise<IQuest[]>;
}
//# sourceMappingURL=quest.service.interface.d.ts.map