import { IQuest } from "../domain/quest/quest.interface";
import { IQuestService } from "../domain/quest/quest.service.interface";
import { IQuestRepository } from "../domain/quest/quest.repository.interface";
import { IQuestValidator } from "../domain/quest/quest.validator.interface";
import { IUserRepository } from "../domain/user/user.repository.interface";
import { IQuestSubmissionRepository } from "../domain/quest_submission/quest_submission.repository.interface";
export declare class QuestService implements IQuestService {
    private questSubmissionRepository;
    private questRepository;
    private questValidator;
    private userRepository;
    constructor(questSubmissionRepository: IQuestSubmissionRepository, // Можемо залишити, раптом знадобиться для інших методів
    questRepository: IQuestRepository, questValidator: IQuestValidator, userRepository: IUserRepository);
    createQuest(data: IQuest): Promise<IQuest>;
    getQuestsForUser(userId: string): Promise<IQuest[]>;
}
//# sourceMappingURL=quest.service.d.ts.map