import { IUserRepository } from "../domain/user/user.repository.interface";
import { IStoreService } from "../domain/store/store.service.interface";
import { IStoreRepository } from "../domain/store/store.repository.interface";
export declare class StoreService implements IStoreService {
    private storeRepository;
    private userRepository;
    constructor(storeRepository: IStoreRepository, userRepository: IUserRepository);
    getStoreCatalog(): Promise<import("../domain/store/store_item.interface").IStoreItem[]>;
    buyItem(userId: string, itemId: string): Promise<{
        success: boolean;
        message: string;
        remainingCoins: number;
    }>;
}
//# sourceMappingURL=store.service.d.ts.map