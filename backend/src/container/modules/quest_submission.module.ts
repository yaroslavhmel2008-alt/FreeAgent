import { container } from "../container";
import { TYPES } from "../../types"; // Перевір, чи правильний шлях до TYPES у тебе
import {QuestSubmissionRepository} from "../../repositories/quest_submission.repository";
import {QuestSubmissionService} from "../../services/quest_submission.service";
import QuestSubmissionController from "../../controllers/quest_submission.controller";

export function registerQuestSubmissionModule() {
    container.singleton(TYPES.QuestSubmissionRepository, () => new QuestSubmissionRepository());

    // 🔥 ОСЬ ГОЛОВНА ЗМІНА: ПЕРЕДАЄМО 3 РЕПОЗИТОРІЇ ЗАМІСТЬ 1
    container.singleton(TYPES.QuestSubmissionService, () => {
        return new QuestSubmissionService(
            container.get(TYPES.QuestSubmissionRepository),
            container.get(TYPES.QuestRepository),
            container.get(TYPES.UserRepository)
        );
    });

    container.singleton(TYPES.QuestSubmissionController, () => {
        return new QuestSubmissionController(container.get(TYPES.QuestSubmissionService));
    });
}