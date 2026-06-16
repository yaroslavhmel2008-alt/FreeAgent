"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestSubmission = void 0;
class QuestSubmission {
    constructor(questId, userId, videoUrl, status, id, feedback, reviewedBy, reviewedAt, createdAt) {
        this.questId = questId;
        this.userId = userId;
        this.videoUrl = videoUrl;
        this.status = status;
        this.id = id;
        this.feedback = feedback;
        this.reviewedBy = reviewedBy;
        this.reviewedAt = reviewedAt;
        this.createdAt = createdAt;
    }
}
exports.QuestSubmission = QuestSubmission;
//# sourceMappingURL=quest_submission.entity.js.map