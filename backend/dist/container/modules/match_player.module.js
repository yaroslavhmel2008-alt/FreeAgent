"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerMatchPlayerModule = registerMatchPlayerModule;
const container_1 = require("../container");
const types_1 = require("../../types");
const match_player_repository_1 = require("../../repositories/match_player.repository");
const match_player_validator_1 = require("../../validators/match_player.validator");
const match_player_service_1 = require("../../services/match_player.service");
const match_player_controller_1 = __importDefault(require("../../controllers/match_player.controller"));
function registerMatchPlayerModule() {
    container_1.container.singleton(types_1.TYPES.MatchPlayerRepository, () => new match_player_repository_1.MatchPlayerRepository());
    container_1.container.singleton(types_1.TYPES.MatchPlayerValidator, () => new match_player_validator_1.MatchPlayerValidator());
    container_1.container.singleton(types_1.TYPES.MatchPlayerService, () => new match_player_service_1.MatchPlayerService(container_1.container.get(types_1.TYPES.MatchPlayerValidator), container_1.container.get(types_1.TYPES.MatchPlayerRepository), container_1.container.get(types_1.TYPES.MatchRepository), container_1.container.get(types_1.TYPES.UserRepository), container_1.container.get(types_1.TYPES.NotificationService)));
    container_1.container.singleton(types_1.TYPES.MatchPlayerController, () => new match_player_controller_1.default(container_1.container.get(types_1.TYPES.MatchPlayerService), container_1.container.get(types_1.TYPES.MatchService)));
}
//# sourceMappingURL=match_player.module.js.map