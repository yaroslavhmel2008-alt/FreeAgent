import { IReview } from "./review.interface";

export interface IReviewService {
    createReview(data: IReview): Promise<IReview>;
    getMatchReviews(matchId: string): Promise<IReview[]>;
}
