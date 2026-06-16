"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerPitchModule = registerPitchModule;
const container_1 = require("../container");
const types_1 = require("../../types");
const pitch_repository_1 = require("../../repositories/pitch.repository");
const pitch_validator_1 = require("../../validators/pitch.validator");
const pitch_service_1 = require("../../services/pitch.service");
const pitch_controller_1 = __importDefault(require("../../controllers/pitch.controller"));
function registerPitchModule() {
    container_1.container.singleton(types_1.TYPES.PitchRepository, () => new pitch_repository_1.PitchRepository());
    container_1.container.singleton(types_1.TYPES.PitchValidator, () => new pitch_validator_1.PitchValidator());
    container_1.container.singleton(types_1.TYPES.PitchService, () => new pitch_service_1.PitchService(container_1.container.get(types_1.TYPES.PitchValidator), container_1.container.get(types_1.TYPES.PitchRepository)));
    container_1.container.singleton(types_1.TYPES.PitchController, () => new pitch_controller_1.default(container_1.container.get(types_1.TYPES.PitchService)));
}
//# sourceMappingURL=pitch.module.js.map