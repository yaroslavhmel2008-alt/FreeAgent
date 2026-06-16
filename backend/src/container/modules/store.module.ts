import { container } from "../container"; // Шлях може відрізнятися залежно від того, як експортується container
import { TYPES } from "../../types";
import { StoreRepository } from "../../repositories/store.repository";
import { StoreService } from "../../services/store.service";
import { StoreController } from "../../controllers/store.controller";

export function registerStoreModule() {
    // 1. Реєструємо репозиторій
    container.singleton(TYPES.StoreRepository, () => new StoreRepository());

    // 2. Реєструємо сервіс (інжектимо репозиторій магазину та репозиторій юзерів для перевірки балансу)
    container.singleton(TYPES.StoreService, () => new StoreService(
        container.get(TYPES.StoreRepository),
        container.get(TYPES.UserRepository)
    ));

    // 3. Реєструємо контролер (інжектимо сервіс)
    container.singleton(TYPES.StoreController, () => new StoreController(
        container.get(TYPES.StoreService)
    ));
}