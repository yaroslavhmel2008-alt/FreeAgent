"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class QuestController {
    constructor(questService) {
        this.questService = questService;
    }
    async createQuest(req, res) {
        try {
            const data = req.body;
            const quest = await this.questService.createQuest(data);
            return res.status(201).json({
                success: true,
                data: quest,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async getQuestsForUser(req, res) {
        try {
            const userId = req.user.id;
            const quests = await this.questService.getQuestsForUser(userId);
            return res.status(200).json({
                success: true,
                data: quests,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}
exports.default = QuestController;
//# sourceMappingURL=quest.controller.js.map