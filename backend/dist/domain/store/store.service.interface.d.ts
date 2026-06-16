import { IStoreItem } from "./store_item.interface";
export interface IStoreService {
    getStoreCatalog(): Promise<IStoreItem[]>;
    buyItem(userId: string, itemId: string): Promise<{
        success: boolean;
        message: string;
        remainingCoins: number;
    }>;
}
//# sourceMappingURL=store.service.interface.d.ts.map