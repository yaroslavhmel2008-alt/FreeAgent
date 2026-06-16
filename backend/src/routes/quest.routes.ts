import * as express from 'express';
import { authenticate } from '../middlewares/authenticate';

const createQuestRoutes = (questController: any) => {
    const router = express.Router();

    router.post('/create', authenticate, questController.createQuest.bind(questController));
    router.get('/my', authenticate, questController.getQuestsForUser.bind(questController));

    return router;
};

export default createQuestRoutes;