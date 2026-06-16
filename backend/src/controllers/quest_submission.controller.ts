import { Request, Response } from 'express';
import { IQuestSubmissionService } from "../domain/quest_submission/quest_submission.service.interface";
import { SubmissionStatus } from "../domain/enums/submission-status.enum";

class QuestSubmissionController {
    constructor(private questSubmissionService: IQuestSubmissionService) {}

    async submitQuest(req: Request, res: Response) {
        try {
            const data = { ...req.body, userId: req.user.id };
            const submission = await this.questSubmissionService.submitQuest(data);

            return res.status(201).json({
                success: true,
                data: submission,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async reviewSubmission(req: Request, res: Response) {
        try {
            const id = String(req.params.id);
            const { status, feedback } = req.body;
            const reviewedBy = req.user.id;

            const submission = await this.questSubmissionService.reviewSubmission(
                id,
                status as SubmissionStatus,
                feedback,
                reviewedBy
            );

            return res.status(200).json({
                success: true,
                data: submission,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async getUserSubmissions(req: Request, res: Response) {
        try {
            const userId = req.user.id;
            const submissions = await this.questSubmissionService.getUserSubmissions(userId);

            return res.status(200).json({
                success: true,
                data: submissions,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async getAllSubmissions(req: Request, res: Response) {
        try {
            const submissions = await this.questSubmissionService.getAllSubmissions();
            return res.status(200).json({
                success: true,
                data: submissions,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

export default QuestSubmissionController;