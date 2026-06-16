"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestSubmissionService = void 0;
const submission_status_enum_1 = require("../domain/enums/submission-status.enum");
class QuestSubmissionService {
    constructor(questSubmissionRepository, questRepository, userRepository) {
        this.questSubmissionRepository = questSubmissionRepository;
        this.questRepository = questRepository;
        this.userRepository = userRepository;
    }
    async submitQuest(data) {
        const submissionData = {
            ...data,
            status: submission_status_enum_1.SubmissionStatus.PENDING
        };
        return await this.questSubmissionRepository.create(submissionData);
    }
    async reviewSubmission(id, status, feedback, reviewedBy) {
        const submission = await this.questSubmissionRepository.updateStatus(id, status, feedback, reviewedBy);
        if (status === submission_status_enum_1.SubmissionStatus.APPROVED) {
            const quest = await this.questRepository.findById(submission.questId);
            if (quest && quest.ratingReward > 0) {
                await this.userRepository.addReward(submission.userId, quest.ratingReward);
            }
        }
        return submission;
    }
    async getUserSubmissions(userId) {
        return await this.questSubmissionRepository.findByUserId(userId);
    }
}
exports.QuestSubmissionService = QuestSubmissionService;
//# sourceMappingURL=quest_submission.service.js.map