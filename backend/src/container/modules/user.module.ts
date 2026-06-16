import {container} from "../container";
import {TYPES} from "../../types";
import { JwtHelper } from "../../helpers/jwt.helper";
import { PasswordHelper } from "../../helpers/password.helper";
import { UserRepository } from "../../repositories/user.repository";
import { UserValidator } from "../../validators/user.validator";
import { UserService } from "../../services/user.service";
import UserController from "../../controllers/user.controller";
import {RefreshTokenRepository} from "../../repositories/refresh_token.repository";

export function registerUserModule() {
    container.singleton(TYPES.PasswordHelper,
        () => new PasswordHelper()
    );

    container.singleton(TYPES.JwtHelper,
        () => new JwtHelper()
    );

    container.singleton(TYPES.UserRepository,
        () => new UserRepository()
    );

    container.singleton(TYPES.UserValidator,
        () => new UserValidator()
    );

    container.singleton(TYPES.RefreshTokenRepository,
        () => new RefreshTokenRepository()
    );

    container.singleton(TYPES.UserService, () => new UserService(
        container.get(TYPES.UserRepository),
        container.get(TYPES.UserValidator),
        container.get(TYPES.PasswordHelper),
        container.get(TYPES.JwtHelper),
        container.get(TYPES.RefreshTokenRepository),
    ));

    container.singleton(TYPES.UserController, () => new UserController(
        container.get(TYPES.UserService),
    ));
}