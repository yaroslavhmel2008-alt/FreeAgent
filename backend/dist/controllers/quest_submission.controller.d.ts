import { Request, Response } from 'express';
import { IQuestSubmissionService } from "../domain/quest_submission/quest_submission.service.interface";
declare class QuestSubmissionController {
    private questSubmissionService;
    constructor(questSubmissionService: IQuestSubmissionService);
    submitQuest(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    reviewSubmission(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getUserSubmissions(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
export default QuestSubmissionController;
//# sourceMappingURL=quest_submission.controller.d.ts.map