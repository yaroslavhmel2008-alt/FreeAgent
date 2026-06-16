import { IReview } from "../domain/review/review.interface";
import { IReviewService } from "../domain/review/review.service.interface";
import { IReviewRepository } from "../domain/review/review.repository.interface";
import { IReviewValidator } from "../domain/review/review.validator.interface";
import { IMatchPlayerRepository } from "../domain/match_player/match_player.repository.interface";
import { IMatchRepository } from "../domain/match/match.repository.interface";
export declare class ReviewService implements IReviewService {
    private reviewRepository;
    private reviewValidator;
    private matchPlayerRepository;
    private matchRepository;
    constructor(reviewRepository: IReviewRepository, reviewValidator: IReviewValidator, matchPlayerRepository: IMatchPlayerRepository, matchRepository: IMatchRepository);
    createReview(data: IReview): Promise<IReview>;
    getMatchReviews(matchId: string): Promise<IReview[]>;
}
//# sourceMappingURL=review.service.d.ts.map