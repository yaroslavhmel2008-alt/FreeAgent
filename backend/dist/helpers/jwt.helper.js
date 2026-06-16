"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtHelper = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class JwtHelper {
    constructor() {
        const secret = process.env.JWT_SECRET?.trim();
        if (!secret) {
            throw new Error('JWT_SECRET environment variable is required');
        }
        this.secret = secret;
        const raw = process.env.JWT_EXPIRES_IN?.trim();
        this.expiresIn = (raw && raw.length > 0 ? raw : '15m');
    }
    signAccessToken(payload) {
        return jsonwebtoken_1.default.sign(payload, this.secret, { expiresIn: this.expiresIn });
    }
    signRefreshToken(payload) {
        return jsonwebtoken_1.default.sign(payload, this.secret, { expiresIn: '7d' });
    }
    verifyRefreshToken(token) {
        return jsonwebtoken_1.default.verify(token, this.secret);
    }
}
exports.JwtHelper = JwtHelper;
//# sourceMappingURL=jwt.helper.js.map