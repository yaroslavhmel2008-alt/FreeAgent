import { Request, Response } from 'express';
import { IQuestService } from "../domain/quest/quest.service.interface";

class QuestController {
    constructor(private questService: IQuestService) {}

    async createQuest(req: Request, res: Response) {
        try {
            const data = req.body;
            const quest = await this.questService.createQuest(data);

            return res.status(201).json({
                success: true,
                data: quest,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async getQuestsForUser(req: Request, res: Response) {
        try {
            const userId = req.user.id;
            const quests = await this.questService.getQuestsForUser(userId);
            
            return res.status(200).json({
                success: true,
                data: quests,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

export default QuestController;