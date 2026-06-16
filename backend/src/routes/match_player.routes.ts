import * as express from 'express';

const createMatchPlayerRoutes = (matchPlayerController: any) => {
    const router = express.Router();

    router.post('/create', matchPlayerController.joinMatch.bind(matchPlayerController));
    router.get('/match/:id', matchPlayerController.getMatchPlayers.bind(matchPlayerController));
    router.get('/player/:id', matchPlayerController.getPlayerMatches.bind(matchPlayerController));
    router.get('/:id', matchPlayerController.getOne.bind(matchPlayerController));
    router.put('/:id', matchPlayerController.update.bind(matchPlayerController));
    router.delete('/:id', matchPlayerController.leaveMatch.bind(matchPlayerController));

    return router;
};

export default createMatchPlayerRoutes;
