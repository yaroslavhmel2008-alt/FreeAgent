"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerMatchModule = registerMatchModule;
const container_1 = require("../container");
const types_1 = require("../../types");
const match_repository_1 = require("../../repositories/match.repository");
const match_validator_1 = require("../../validators/match.validator");
const match_service_1 = require("../../services/match.service");
const match_controller_1 = __importDefault(require("../../controllers/match.controller"));
function registerMatchModule() {
    container_1.container.singleton(types_1.TYPES.MatchRepository, () => new match_repository_1.MatchRepository());
    container_1.container.singleton(types_1.TYPES.MatchValidator, () => new match_validator_1.MatchValidator());
    container_1.container.singleton(types_1.TYPES.MatchService, () => new match_service_1.MatchService(container_1.container.get(types_1.TYPES.MatchRepository), container_1.container.get(types_1.TYPES.MatchValidator), container_1.container.get(types_1.TYPES.PitchRepository)));
    container_1.container.singleton(types_1.TYPES.MatchController, () => new match_controller_1.default(container_1.container.get(types_1.TYPES.MatchService)));
}
//# sourceMappingURL=match.module.js.map