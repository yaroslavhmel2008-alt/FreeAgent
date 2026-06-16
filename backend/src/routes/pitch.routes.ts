import * as express from 'express';

const createPitchRoutes = (pitchController: any) => {
    const router = express.Router();

    router.post('/create', pitchController.create.bind(pitchController));
    router.get('/:id', pitchController.getPitch.bind(pitchController));
    router.put('/:id', pitchController.updatePitch.bind(pitchController));
    router.delete('/:id', pitchController.deletePitch.bind(pitchController));
    router.get('/', pitchController.getAllPitches.bind(pitchController));

    return router;
};

export default createPitchRoutes;
