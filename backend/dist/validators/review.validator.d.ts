import { IReview } from "../domain/review/review.interface";
import { IReviewValidator } from "../domain/review/review.validator.interface";
export declare class ReviewValidator implements IReviewValidator {
    validateCreate(data: IReview): Promise<void>;
}
//# sourceMappingURL=review.validator.d.ts.map