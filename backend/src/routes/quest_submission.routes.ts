import * as express from 'express';
import { authenticate } from '../middlewares/authenticate';
import { requireAdmin } from '../middlewares/requireAdmin';

const createQuestSubmissionRoutes = (questSubmissionController: any) => {
    const router = express.Router();

    router.post('/submit', authenticate, questSubmissionController.submitQuest.bind(questSubmissionController));
    router.put('/review/:id', authenticate, questSubmissionController.reviewSubmission.bind(questSubmissionController));
    router.get('/my', authenticate, questSubmissionController.getUserSubmissions.bind(questSubmissionController));
    router.get('/all', authenticate, requireAdmin, questSubmissionController.getAllSubmissions.bind(questSubmissionController));
    router.get('/all', authenticate, requireAdmin, questSubmissionController.getAllSubmissions.bind(questSubmissionController));
    return router;
};

export default createQuestSubmissionRoutes;