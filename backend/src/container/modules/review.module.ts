import { container } from "../container";
import { TYPES } from "../../types";
import { ReviewRepository } from "../../repositories/review.repository";
import { ReviewValidator } from "../../validators/review.validator";
import { ReviewService } from "../../services/review.service";
import ReviewController from "../../controllers/review.controller";

export function registerReviewModule() {
    container.singleton(TYPES.ReviewRepository, () => new ReviewRepository());
    container.singleton(TYPES.ReviewValidator, () => new ReviewValidator());
    container.singleton(TYPES.ReviewService, () => new ReviewService(
        container.get(TYPES.ReviewRepository),
        container.get(TYPES.ReviewValidator),
        container.get(TYPES.MatchPlayerRepository),
        container.get(TYPES.MatchRepository),
    ));
    container.singleton(TYPES.ReviewController, () => new ReviewController(
        container.get(TYPES.ReviewService),
    ));
}