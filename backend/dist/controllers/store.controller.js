"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoreController = void 0;
class StoreController {
    constructor(storeService) {
        this.storeService = storeService;
        this.getCatalog = async (req, res) => {
            try {
                const items = await this.storeService.getStoreCatalog();
                res.status(200).json({ success: true, data: items });
            }
            catch (error) {
                res.status(500).json({ success: false, message: error.message });
            }
        };
        this.buyItem = async (req, res) => {
            try {
                const userId = req.user.id;
                const { itemId } = req.body;
                if (!userId) {
                    res.status(401).json({ success: false, message: "Не авторизовано" });
                    return;
                }
                if (!itemId) {
                    res.status(400).json({ success: false, message: "ID товару обов'язкове" });
                    return;
                }
                const result = await this.storeService.buyItem(userId, itemId);
                res.status(200).json(result);
            }
            catch (error) {
                res.status(400).json({ success: false, message: error.message });
            }
        };
    }
}
exports.StoreController = StoreController;
//# sourceMappingURL=store.controller.js.map