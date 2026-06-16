"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = createStoreRoutes;
const express_1 = require("express");
const authenticate_1 = require("../middlewares/authenticate");
function createStoreRoutes(storeController) {
    const router = (0, express_1.Router)();
    router.get('/', authenticate_1.authenticate, storeController.getCatalog);
    router.post('/buy', authenticate_1.authenticate, storeController.buyItem);
    return router;
}
//# sourceMappingURL=store.routes.js.map