import { container } from "../container"; // Повернули глобальний імпорт
import { TYPES } from "../../types";
import { QuestRepository } from "../../repositories/quest.repository";
import { QuestValidator } from "../../validators/quest.validator";
import {QuestService} from "../../services/quest.service";
import QuestController from "../../controllers/quest.controller";

export function registerQuestModule(): void { // Без параметрів
    container.singleton(TYPES.QuestRepository, () => new QuestRepository());
    container.singleton(TYPES.QuestValidator, () => new QuestValidator());

    container.singleton(TYPES.QuestService, () => new QuestService(
        container.get(TYPES.QuestSubmissionRepository),
        container.get(TYPES.QuestRepository),
        container.get(TYPES.QuestValidator),
        container.get(TYPES.UserRepository)
    ));

    container.singleton(TYPES.QuestController, () => new QuestController(
        container.get(TYPES.QuestService)
    ));
}