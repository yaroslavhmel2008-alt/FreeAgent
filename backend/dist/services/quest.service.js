"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestService = void 0;
class QuestService {
    constructor(questSubmissionRepository, // Можемо залишити, раптом знадобиться для інших методів
    questRepository, questValidator, userRepository) {
        this.questSubmissionRepository = questSubmissionRepository;
        this.questRepository = questRepository;
        this.questValidator = questValidator;
        this.userRepository = userRepository;
    }
    async createQuest(data) {
        // 1. Валідуємо дані через валідатор з DI
        await this.questValidator.validateCreate(data);
        // 2. Просто прокидаємо чистий DTO/об'єкт інтерфейсу в репозиторій за канонами Data Mapper
        return await this.questRepository.create(data);
    }
    async getQuestsForUser(userId) {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new Error("Користувача не знайдено.");
        }
        // 🔥 Тепер усю магію з isLocked, isCompleted та isPending робить база даних!
        // Просто передаємо рівень юзера і його ID в наш оновлений репозиторій:
        return await this.questRepository.findByLevel(user.level, userId);
    }
}
exports.QuestService = QuestService;
//# sourceMappingURL=quest.service.js.map