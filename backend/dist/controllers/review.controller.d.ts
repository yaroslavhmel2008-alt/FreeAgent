import { Request, Response } from 'express';
import { IReviewService } from "../domain/review/review.service.interface";
declare class ReviewController {
    private reviewService;
    constructor(reviewService: IReviewService);
    createReview(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getMatchReviews(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
export default ReviewController;
//# sourceMappingURL=review.controller.d.ts.map