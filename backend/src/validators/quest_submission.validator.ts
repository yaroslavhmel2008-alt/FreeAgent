import { IQuestSubmission } from "../domain/quest_submission/quest_submission.interface";
import { IQuestSubmissionValidator } from "../domain/quest_submission/quest_submission.validator.interface";
import { SubmissionStatus } from "../domain/enums/submission-status.enum";

const VALID_STATUSES = Object.values(SubmissionStatus);

export class QuestSubmissionValidator implements IQuestSubmissionValidator {
    async validateCreate(data: IQuestSubmission) {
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

    async validateReview(data: Partial<IQuestSubmission>) {
        if (!data.status || !VALID_STATUSES.includes(data.status)) {
            throw new Error(`Невірний статус. Оберіть один з: ${VALID_STATUSES.join(', ')}`);
        }

        if (data.status === SubmissionStatus.REJECTED && !data.feedback) {
            throw new Error("При відхиленні потрібно вказати причину.");
        }
    }
}