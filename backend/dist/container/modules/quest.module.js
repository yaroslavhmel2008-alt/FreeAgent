"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerQuestModule = registerQuestModule;
const container_1 = require("../container"); // Повернули глобальний імпорт
const types_1 = require("../../types");
const quest_repository_1 = require("../../repositories/quest.repository");
const quest_validator_1 = require("../../validators/quest.validator");
const quest_service_1 = require("../../services/quest.service");
const quest_controller_1 = __importDefault(require("../../controllers/quest.controller"));
function registerQuestModule() {
    container_1.container.singleton(types_1.TYPES.QuestRepository, () => new quest_repository_1.QuestRepository());
    container_1.container.singleton(types_1.TYPES.QuestValidator, () => new quest_validator_1.QuestValidator());
    container_1.container.singleton(types_1.TYPES.QuestService, () => new quest_service_1.QuestService(container_1.container.get(types_1.TYPES.QuestSubmissionRepository), container_1.container.get(types_1.TYPES.QuestRepository), container_1.container.get(types_1.TYPES.QuestValidator), container_1.container.get(types_1.TYPES.UserRepository)));
    container_1.container.singleton(types_1.TYPES.QuestController, () => new quest_controller_1.default(container_1.container.get(types_1.TYPES.QuestService)));
}
//# sourceMappingURL=quest.module.js.map