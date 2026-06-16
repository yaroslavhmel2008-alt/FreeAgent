import { IStoreItem } from "./store_item.interface";
export interface IStoreRepository {
    getAllItems(): Promise<IStoreItem[]>;
    getItemById(id: string): Promise<IStoreItem | null>;
    purchaseItem(userId: string, itemId: string, price: number): Promise<boolean>;
}
//# sourceMappingURL=store.repository.interface.d.ts.map