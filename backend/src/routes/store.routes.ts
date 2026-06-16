import { Router } from 'express';
import { StoreController } from '../controllers/store.controller';
import { authenticate } from '../middlewares/authenticate';


export default function createStoreRoutes(storeController: StoreController) {
    const router = Router();

    router.get('/', authenticate, storeController.getCatalog);
    router.post('/buy', authenticate, storeController.buyItem);

    return router;
}