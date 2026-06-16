import { Request, Response } from 'express';
import { IStoreService } from '../domain/store/store.service.interface';
export declare class StoreController {
    private storeService;
    constructor(storeService: IStoreService);
    getCatalog: (req: Request, res: Response) => Promise<void>;
    buyItem: (req: Request, res: Response) => Promise<void>;
}
//# sourceMappingURL=store.controller.d.ts.map