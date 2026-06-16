"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestValidator = void 0;
const user_level_enum_1 = require("../domain/enums/user-level.enum");
const VALID_LEVELS = Object.values(user_level_enum_1.UserLevel);
class QuestValidator {
    async validateCreate(data) {
        if (!data.title || typeof data.title !== "string" || data.title.trim() === "") {
            throw new Error("Не вказано назву квесту.");
        }
        if (!data.description || typeof data.description !== "string" || data.description.trim() === "") {
            throw new Error("Не вказано опис квесту.");
        }
        if (!data.minLevel || !VALID_LEVELS.includes(data.minLevel)) {
            throw new Error(`Невірний мінімальний рівень. Оберіть один з: ${VALID_LEVELS.join(', ')}`);
        }
        if (!data.maxLevel || !VALID_LEVELS.includes(data.maxLevel)) {
            throw new Error(`Невірний максимальний рівень. Оберіть один з: ${VALID_LEVELS.join(', ')}`);
        }
        if (data.ratingReward === undefined || data.ratingReward === null) {
            throw new Error("Не вказано винагороду за квест.");
        }
        if (typeof data.ratingReward !== "number" || data.ratingReward <= 0) {
            throw new Error("Винагорода має бути більше 0.");
        }
    }
}
exports.QuestValidator = QuestValidator;
//# sourceMappingURL=quest.validator.js.map