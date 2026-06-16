import { Review } from "../domain/review/review.entity";
import { IReview } from "../domain/review/review.interface";
import { IReviewService } from "../domain/review/review.service.interface";
import { IReviewRepository } from "../domain/review/review.repository.interface";
import { IReviewValidator } from "../domain/review/review.validator.interface";
import { IMatchPlayerRepository } from "../domain/match_player/match_player.repository.interface";
import { IMatchRepository } from "../domain/match/match.repository.interface";
import { MatchStatus } from "../domain/enums/match-status.enum";

export class ReviewService implements IReviewService {
    constructor(
        private reviewRepository: IReviewRepository,
        private reviewValidator: IReviewValidator,
        private matchPlayerRepository: IMatchPlayerRepository,
        private matchRepository: IMatchRepository,
    ) {}

    async createReview(data: IReview) {
        await this.reviewValidator.validateCreate(data);

        const ticket = await this.matchPlayerRepository.findById(data.ticketId);
        if (!ticket) {
            throw new Error("Ticket не знайдено.");
        }

        const match = await this.matchRepository.getById(ticket.match_id);
        if (!match) {
            throw new Error("Матч не знайдено.");
        }
        if (match.status !== MatchStatus.ENDED) {
            throw new Error("Оцінку можна залишити тільки після завершення матчу.");
        }


        const existingReview = await this.reviewRepository.findByUserAndMatch(
            ticket.player_id,
            ticket.match_id
        );
        if (existingReview) {
            throw new Error("Ви вже залишили оцінку для цього матчу.");
        }

        const newReview = new Review(
            data.ticketId,
            data.rating,
            data.comment,
        );

        return await this.reviewRepository.create(newReview);
    }

    async getMatchReviews(matchId: string) {
        return await this.reviewRepository.findByMatchId(matchId);
    }
}