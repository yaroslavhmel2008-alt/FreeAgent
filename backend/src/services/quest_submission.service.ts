import { IQuestSubmissionService } from "../domain/quest_submission/quest_submission.service.interface";
import { IQuestSubmissionRepository } from "../domain/quest_submission/quest_submission.repository.interface";
import { IQuestRepository } from "../domain/quest/quest.repository.interface";
import { IUserRepository } from "../domain/user/user.repository.interface";
import { SubmissionStatus } from "../domain/enums/submission-status.enum";

export class QuestSubmissionService implements IQuestSubmissionService {
    constructor(
        private questSubmissionRepository: IQuestSubmissionRepository,
        private questRepository: IQuestRepository,
        private userRepository: IUserRepository
    ) {}

    async submitQuest(data: any) {
        const submissionData = {
            ...data,
            status: SubmissionStatus.PENDING
        };
        return await this.questSubmissionRepository.create(submissionData);
    }

    async reviewSubmission(id: string, status: SubmissionStatus, feedback: string, reviewedBy: string) {
        const submission = await this.questSubmissionRepository.updateStatus(id, status, feedback, reviewedBy);

        if (status === SubmissionStatus.APPROVED) {
            const quest = await this.questRepository.findById(submission.questId);
            if (quest && quest.ratingReward > 0) {
                await this.userRepository.addReward(submission.userId, quest.ratingReward);
            }
        }
        return submission;
    }

    async getUserSubmissions(userId: string) {
        return await this.questSubmissionRepository.findByUserId(userId);
    }

    async getAllSubmissions() {
        return await this.questSubmissionRepository.findAll();
    }
}