"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewService = void 0;
const review_entity_1 = require("../domain/review/review.entity");
const match_status_enum_1 = require("../domain/enums/match-status.enum");
class ReviewService {
    constructor(reviewRepository, reviewValidator, matchPlayerRepository, matchRepository) {
        this.reviewRepository = reviewRepository;
        this.reviewValidator = reviewValidator;
        this.matchPlayerRepository = matchPlayerRepository;
        this.matchRepository = matchRepository;
    }
    async createReview(data) {
        await this.reviewValidator.validateCreate(data);
        const ticket = await this.matchPlayerRepository.findById(data.ticketId);
        if (!ticket) {
            throw new Error("Ticket не знайдено.");
        }
        const match = await this.matchRepository.getById(ticket.match_id);
        if (!match) {
            throw new Error("Матч не знайдено.");
        }
        if (match.status !== match_status_enum_1.MatchStatus.ENDED) {
            throw new Error("Оцінку можна залишити тільки після завершення матчу.");
        }
        const existingReview = await this.reviewRepository.findByUserAndMatch(ticket.player_id, ticket.match_id);
        if (existingReview) {
            throw new Error("Ви вже залишили оцінку для цього матчу.");
        }
        const newReview = new review_entity_1.Review(data.ticketId, data.rating, data.comment);
        return await this.reviewRepository.create(newReview);
    }
    async getMatchReviews(matchId) {
        return await this.reviewRepository.findByMatchId(matchId);
    }
}
exports.ReviewService = ReviewService;
//# sourceMappingURL=review.service.js.map