"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerQuestSubmissionModule = registerQuestSubmissionModule;
const container_1 = require("../container");
const types_1 = require("../../types"); // Перевір, чи правильний шлях до TYPES у тебе
const quest_submission_repository_1 = require("../../repositories/quest_submission.repository");
const quest_submission_service_1 = require("../../services/quest_submission.service");
const quest_submission_controller_1 = __importDefault(require("../../controllers/quest_submission.controller"));
function registerQuestSubmissionModule() {
    container_1.container.singleton(types_1.TYPES.QuestSubmissionRepository, () => new quest_submission_repository_1.QuestSubmissionRepository());
    // 🔥 ОСЬ ГОЛОВНА ЗМІНА: ПЕРЕДАЄМО 3 РЕПОЗИТОРІЇ ЗАМІСТЬ 1
    container_1.container.singleton(types_1.TYPES.QuestSubmissionService, () => {
        return new quest_submission_service_1.QuestSubmissionService(container_1.container.get(types_1.TYPES.QuestSubmissionRepository), container_1.container.get(types_1.TYPES.QuestRepository), container_1.container.get(types_1.TYPES.UserRepository));
    });
    container_1.container.singleton(types_1.TYPES.QuestSubmissionController, () => {
        return new quest_submission_controller_1.default(container_1.container.get(types_1.TYPES.QuestSubmissionService));
    });
}
//# sourceMappingURL=quest_submission.module.js.map