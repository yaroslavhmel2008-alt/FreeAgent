import * as express from 'express';
import { authenticate } from '../middlewares/authenticate';

const createReviewRoutes = (reviewController: any) => {
    const router = express.Router();

    router.post('/create', authenticate, reviewController.createReview.bind(reviewController));
    router.get('/match/:id', reviewController.getMatchReviews.bind(reviewController));

    return router;
};

export default createReviewRoutes;