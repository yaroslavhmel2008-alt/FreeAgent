import { Request, Response } from 'express';
import { IStoreService } from '../domain/store/store.service.interface';

export class StoreController {
    constructor(private storeService: IStoreService) {}
    
    getCatalog = async (req: Request, res: Response): Promise<void> => {
        try {
            const items = await this.storeService.getStoreCatalog();
            res.status(200).json({ success: true, data: items });
        } catch (error: any) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
    
    buyItem = async (req: Request, res: Response): Promise<void> => {
        try {
            const userId = req.user.id;
            const { itemId } = req.body;

            if (!userId) {
                res.status(401).json({ success: false, message: "Не авторизовано" });
                return;
            }

            if (!itemId) {
                res.status(400).json({ success: false, message: "ID товару обов'язкове" });
                return;
            }

            const result = await this.storeService.buyItem(userId, itemId);
            res.status(200).json(result);
        } catch (error: any) {
            res.status(400).json({ success: false, message: error.message });
        }
    };
}