"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerReviewModule = registerReviewModule;
const container_1 = require("../container");
const types_1 = require("../../types");
const review_repository_1 = require("../../repositories/review.repository");
const review_validator_1 = require("../../validators/review.validator");
const review_service_1 = require("../../services/review.service");
const review_controller_1 = __importDefault(require("../../controllers/review.controller"));
function registerReviewModule() {
    container_1.container.singleton(types_1.TYPES.ReviewRepository, () => new review_repository_1.ReviewRepository());
    container_1.container.singleton(types_1.TYPES.ReviewValidator, () => new review_validator_1.ReviewValidator());
    container_1.container.singleton(types_1.TYPES.ReviewService, () => new review_service_1.ReviewService(container_1.container.get(types_1.TYPES.ReviewRepository), container_1.container.get(types_1.TYPES.ReviewValidator), container_1.container.get(types_1.TYPES.MatchPlayerRepository), container_1.container.get(types_1.TYPES.MatchRepository)));
    container_1.container.singleton(types_1.TYPES.ReviewController, () => new review_controller_1.default(container_1.container.get(types_1.TYPES.ReviewService)));
}
//# sourceMappingURL=review.module.js.map