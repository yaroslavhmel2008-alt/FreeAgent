import { IQuestSubmissionService } from "../domain/quest_submission/quest_submission.service.interface";
import { IQuestSubmissionRepository } from "../domain/quest_submission/quest_submission.repository.interface";
import { IQuestRepository } from "../domain/quest/quest.repository.interface";
import { IUserRepository } from "../domain/user/user.repository.interface";
import { SubmissionStatus } from "../domain/enums/submission-status.enum";
export declare class QuestSubmissionService implements IQuestSubmissionService {
    private questSubmissionRepository;
    private questRepository;
    private userRepository;
    constructor(questSubmissionRepository: IQuestSubmissionRepository, questRepository: IQuestRepository, userRepository: IUserRepository);
    submitQuest(data: any): Promise<import("../domain/quest_submission/quest_submission.interface").IQuestSubmission>;
    reviewSubmission(id: string, status: SubmissionStatus, feedback: string, reviewedBy: string): Promise<import("../domain/quest_submission/quest_submission.interface").IQuestSubmission>;
    getUserSubmissions(userId: string): Promise<import("../domain/quest_submission/quest_submission.interface").IQuestSubmission[]>;
}
//# sourceMappingURL=quest_submission.service.d.ts.map