"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestSubmissionValidator = void 0;
const submission_status_enum_1 = require("../domain/enums/submission-status.enum");
const VALID_STATUSES = Object.values(submission_status_enum_1.SubmissionStatus);
class QuestSubmissionValidator {
    async validateCreate(data) {
        if (!data.questId || typeof data.questId !== "string" || data.questId.trim() === "") {
            throw new Error("Не вказано ID квесту.");
        }
        if (!data.userId || typeof data.userId !== "string" || data.userId.trim() === "") {
            throw new Error("Не вказано ID гравця.");
        }
        if (!data.videoUrl || typeof data.videoUrl !== "string" || data.videoUrl.trim() === "") {
            throw new Error("Не вказано посилання на відео.");
        }
    }
    async validateReview(data) {
        if (!data.status || !VALID_STATUSES.includes(data.status)) {
            throw new Error(`Невірний статус. Оберіть один з: ${VALID_STATUSES.join(', ')}`);
        }
        if (data.status === submission_status_enum_1.SubmissionStatus.REJECTED && !data.feedback) {
            throw new Error("При відхиленні потрібно вказати причину.");
        }
    }
}
exports.QuestSubmissionValidator = QuestSubmissionValidator;
//# sourceMappingURL=quest_submission.validator.js.map