"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerStoreModule = registerStoreModule;
const container_1 = require("../container"); // Шлях може відрізнятися залежно від того, як експортується container
const types_1 = require("../../types");
const store_repository_1 = require("../../repositories/store.repository");
const store_service_1 = require("../../services/store.service");
const store_controller_1 = require("../../controllers/store.controller");
function registerStoreModule() {
    // 1. Реєструємо репозиторій
    container_1.container.singleton(types_1.TYPES.StoreRepository, () => new store_repository_1.StoreRepository());
    // 2. Реєструємо сервіс (інжектимо репозиторій магазину та репозиторій юзерів для перевірки балансу)
    container_1.container.singleton(types_1.TYPES.StoreService, () => new store_service_1.StoreService(container_1.container.get(types_1.TYPES.StoreRepository), container_1.container.get(types_1.TYPES.UserRepository)));
    // 3. Реєструємо контролер (інжектимо сервіс)
    container_1.container.singleton(types_1.TYPES.StoreController, () => new store_controller_1.StoreController(container_1.container.get(types_1.TYPES.StoreService)));
}
//# sourceMappingURL=store.module.js.map