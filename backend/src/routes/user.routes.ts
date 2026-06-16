import * as express from 'express';
import { authenticate } from '../middlewares/authenticate';

const createUserRoutes = (userController: any) => {
    const router = express.Router();

    router.post('/register', userController.create.bind(userController));
    router.post('/login', userController.login.bind(userController));
    
    router.get('/profile', authenticate, userController.getProfile.bind(userController));
    router.put('/profile', authenticate, userController.updateProfile.bind(userController));
    router.delete('/profile', authenticate, userController.deleteProfile.bind(userController));
    router.post('/balance', authenticate, userController.topUpBalance.bind(userController));
    router.post('/refresh', userController.refresh.bind(userController));
    router.post('/logout', userController.logout.bind(userController));

    return router;
};

export default createUserRoutes;