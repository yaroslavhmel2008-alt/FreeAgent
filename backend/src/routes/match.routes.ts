import * as express from 'express';
import { authenticate } from '../middlewares/authenticate';

const createMatchRoutes = (matchController: any) => {
    const router = express.Router();

    router.post('/create', authenticate, matchController.create.bind(matchController));
    router.put('/:id/status', authenticate, matchController.updateStatus.bind(matchController));
    router.get('/:id', matchController.getMatch.bind(matchController));
    router.put('/:id', authenticate, matchController.updateMatch.bind(matchController));
    router.delete('/:id', authenticate, matchController.deleteMatch.bind(matchController));
    router.get('/', matchController.getAllMatches.bind(matchController));

    return router;
};

export default createMatchRoutes;