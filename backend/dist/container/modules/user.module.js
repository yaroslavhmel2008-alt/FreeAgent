"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUserModule = registerUserModule;
const container_1 = require("../container");
const types_1 = require("../../types");
const jwt_helper_1 = require("../../helpers/jwt.helper");
const password_helper_1 = require("../../helpers/password.helper");
const user_repository_1 = require("../../repositories/user.repository");
const user_validator_1 = require("../../validators/user.validator");
const user_service_1 = require("../../services/user.service");
const user_controller_1 = __importDefault(require("../../controllers/user.controller"));
const refresh_token_repository_1 = require("../../repositories/refresh_token.repository");
function registerUserModule() {
    container_1.container.singleton(types_1.TYPES.PasswordHelper, () => new password_helper_1.PasswordHelper());
    container_1.container.singleton(types_1.TYPES.JwtHelper, () => new jwt_helper_1.JwtHelper());
    container_1.container.singleton(types_1.TYPES.UserRepository, () => new user_repository_1.UserRepository());
    container_1.container.singleton(types_1.TYPES.UserValidator, () => new user_validator_1.UserValidator());
    container_1.container.singleton(types_1.TYPES.RefreshTokenRepository, () => new refresh_token_repository_1.RefreshTokenRepository());
    container_1.container.singleton(types_1.TYPES.UserService, () => new user_service_1.UserService(container_1.container.get(types_1.TYPES.UserRepository), container_1.container.get(types_1.TYPES.UserValidator), container_1.container.get(types_1.TYPES.PasswordHelper), container_1.container.get(types_1.TYPES.JwtHelper), container_1.container.get(types_1.TYPES.RefreshTokenRepository)));
    container_1.container.singleton(types_1.TYPES.UserController, () => new user_controller_1.default(container_1.container.get(types_1.TYPES.UserService)));
}
//# sourceMappingURL=user.module.js.map