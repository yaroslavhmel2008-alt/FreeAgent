import { UserLevel } from "../enums/user-level.enum";
import { IQuest } from "./quest.interface";
export interface IQuestRepository {
    create(data: IQuest): Promise<IQuest>;
    findByLevel(level: UserLevel, userId: string): Promise<IQuest[]>;
    findById(id: string): Promise<IQuest | null>;
}
//# sourceMappingURL=quest.repository.interface.d.ts.map