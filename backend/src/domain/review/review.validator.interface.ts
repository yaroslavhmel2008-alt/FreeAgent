import { IReview } from "./review.interface";

export interface IReviewValidator {
    validateCreate(data: IReview): Promise<void>;
}
