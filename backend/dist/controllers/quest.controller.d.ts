import { Request, Response } from 'express';
import { IQuestService } from "../domain/quest/quest.service.interface";
declare class QuestController {
    private questService;
    constructor(questService: IQuestService);
    createQuest(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getQuestsForUser(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
export default QuestController;
//# sourceMappingURL=quest.controller.d.ts.map