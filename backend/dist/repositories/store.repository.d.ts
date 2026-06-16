import { IStoreItem } from "../domain/store/store_item.interface";
import { IStoreRepository } from "../domain/store/store.repository.interface";
export declare class StoreRepository implements IStoreRepository {
    getAllItems(): Promise<IStoreItem[]>;
    getItemById(id: string): Promise<IStoreItem | null>;
    purchaseItem(userId: string, itemId: string, price: number): Promise<boolean>;
}
//# sourceMappingURL=store.repository.d.ts.map