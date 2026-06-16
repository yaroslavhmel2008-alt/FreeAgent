import { Request, Response } from 'express';
import { IReviewService } from "../domain/review/review.service.interface";

class ReviewController {
    constructor(private reviewService: IReviewService) {}

    async createReview(req: Request, res: Response) {
        try {
            const data = { ...req.body, userId: req.user.id };
            const review = await this.reviewService.createReview(data);

            return res.status(201).json({
                success: true,
                data: review,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async getMatchReviews(req: Request, res: Response) {
        try {
            const matchId = String(req.params.id);
            const reviews = await this.reviewService.getMatchReviews(matchId);

            return res.status(200).json({
                success: true,
                data: reviews,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

export default ReviewController;