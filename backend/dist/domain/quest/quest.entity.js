"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Quest = void 0;
class Quest {
    constructor(data) {
        this.title = data.title;
        this.description = data.description;
        this.minLevel = data.minLevel;
        this.maxLevel = data.maxLevel;
        this.ratingReward = data.ratingReward;
        this.id = data.id;
        this.videoUrl = data.videoUrl;
        this.createdAt = data.createdAt;
        this.requiredQuestId = data.requiredQuestId;
    }
}
exports.Quest = Quest;
//# sourceMappingURL=quest.entity.js.map