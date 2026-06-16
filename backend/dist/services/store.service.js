"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoreService = void 0;
class StoreService {
    constructor(storeRepository, userRepository) {
        this.storeRepository = storeRepository;
        this.userRepository = userRepository;
    }
    async getStoreCatalog() {
        return await this.storeRepository.getAllItems();
    }
    async buyItem(userId, itemId) {
        const item = await this.storeRepository.getItemById(itemId);
        if (!item)
            throw new Error("Товар не знайдено");
        const user = await this.userRepository.findById(userId);
        if (!user)
            throw new Error("Користувача не знайдено");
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
exports.StoreService = StoreService;
//# sourceMappingURL=store.service.js.map