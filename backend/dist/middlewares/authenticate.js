"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Токен відсутній або має невірний формат'
        });
    }
    const token = authHeader.split(' ')[1];
    try {
        const payload = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        // Тепер TypeScript бачить req.user завдяки розширенню типів
        req.user = { id: payload.sub };
        next();
    }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Токен невалідний або прострочений'
        });
    }
}
//# sourceMappingURL=authenticate.js.map