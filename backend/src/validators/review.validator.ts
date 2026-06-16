import { IReview } from "../domain/review/review.interface";
import { IReviewValidator } from "../domain/review/review.validator.interface";

export class ReviewValidator implements IReviewValidator {
    async validateCreate(data: IReview) {
        if (!data.ticketId || typeof data.ticketId !== "string" || data.ticketId.trim() === "") {
            throw new Error("Не вказано ID ticket.");
        }

        if (data.rating === undefined || data.rating === null) {
            throw new Error("Не вказано оцінку.");
        }

        if (typeof data.rating !== "number" || data.rating < 1 || data.rating > 5) {
            throw new Error("Оцінка має бути числом від 1 до 5.");
        }

        if (data.comment && typeof data.comment !== "string") {
            throw new Error("Коментар має бути рядком.");
        }
    }
}