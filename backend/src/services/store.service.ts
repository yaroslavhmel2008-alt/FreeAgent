import { IUserRepository } from "../domain/user/user.repository.interface";
import {IStoreService} from "../domain/store/store.service.interface";
import {IStoreRepository} from "../domain/store/store.repository.interface";

export class StoreService implements IStoreService {
    constructor(
        private storeRepository: IStoreRepository,
        private userRepository: IUserRepository
    ) {}
    
    async getStoreCatalog() {
        return await this.storeRepository.getAllItems();
    }

    async buyItem(userId: string, itemId: string) {
        const item = await this.storeRepository.getItemById(itemId);
        if (!item) throw new Error("Товар не знайдено");
        
        const user = await this.userRepository.findById(userId);
        if (!user) throw new Error("Користувача не знайдено");

        console.log("DEBUG: user.coins =", user.coins, "item.priceCoins =", item.priceCoins);
        
        if (user.coins === undefined || user.coins < item.priceCoins) {
            throw new Error("Недостатньо монет на балансі");
        }
        
        await this.storeRepository.purchaseItem(userId, itemId, item.priceCoins);

        const newCoins = user.coins - item.priceCoins;
        await this.userRepository.updateCoins(userId, newCoins);

        return {
            success: true,
            message: `Ви успішно купили ${item.name}!`,
            remainingCoins: user.coins - item.priceCoins
        };
    }
}