"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ReviewController {
    constructor(reviewService) {
        this.reviewService = reviewService;
    }
    async createReview(req, res) {
        try {
            const data = { ...req.body, userId: req.user.id };
            const review = await this.reviewService.createReview(data);
            return res.status(201).json({
                success: true,
                data: review,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async getMatchReviews(req, res) {
        try {
            const matchId = String(req.params.id);
            const reviews = await this.reviewService.getMatchReviews(matchId);
            return res.status(200).json({
                success: true,
                data: reviews,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}
exports.default = ReviewController;
//# sourceMappingURL=review.controller.js.map