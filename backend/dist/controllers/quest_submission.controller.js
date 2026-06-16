"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class QuestSubmissionController {
    constructor(questSubmissionService) {
        this.questSubmissionService = questSubmissionService;
    }
    async submitQuest(req, res) {
        try {
            const data = { ...req.body, userId: req.user.id };
            const submission = await this.questSubmissionService.submitQuest(data);
            return res.status(201).json({
                success: true,
                data: submission,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async reviewSubmission(req, res) {
        try {
            const id = String(req.params.id);
            const { status, feedback } = req.body;
            const reviewedBy = req.user.id;
            const submission = await this.questSubmissionService.reviewSubmission(id, status, feedback, reviewedBy);
            return res.status(200).json({
                success: true,
                data: submission,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    async getUserSubmissions(req, res) {
        try {
            const userId = req.user.id;
            const submissions = await this.questSubmissionService.getUserSubmissions(userId);
            return res.status(200).json({
                success: true,
                data: submissions,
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
exports.default = QuestSubmissionController;
//# sourceMappingURL=quest_submission.controller.js.map