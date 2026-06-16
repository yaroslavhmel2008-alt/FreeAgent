import { IQuest } from "../domain/quest/quest.interface";
import { IQuestService } from "../domain/quest/quest.service.interface";
import { IQuestRepository } from "../domain/quest/quest.repository.interface";
import { IQuestValidator } from "../domain/quest/quest.validator.interface";
import { IUserRepository } from "../domain/user/user.repository.interface";
import { IQuestSubmissionRepository } from "../domain/quest_submission/quest_submission.repository.interface";

export class QuestService implements IQuestService {
    constructor(
        private questSubmissionRepository: IQuestSubmissionRepository, // Можемо залишити, раптом знадобиться для інших методів
        private questRepository: IQuestRepository,
        private questValidator: IQuestValidator,
        private userRepository: IUserRepository,
    ) {}

    async createQuest(data: IQuest) {
        // 1. Валідуємо дані через валідатор з DI
        await this.questValidator.validateCreate(data);

        // 2. Просто прокидаємо чистий DTO/об'єкт інтерфейсу в репозиторій за канонами Data Mapper
        return await this.questRepository.create(data);
    }

    async getQuestsForUser(userId: string) {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new Error("Користувача не знайдено.");
        }

        // 🔥 Тепер усю магію з isLocked, isCompleted та isPending робить база даних!
        // Просто передаємо рівень юзера і його ID в наш оновлений репозиторій:
        return await this.questRepository.findByLevel(user.level, userId);
    }
}