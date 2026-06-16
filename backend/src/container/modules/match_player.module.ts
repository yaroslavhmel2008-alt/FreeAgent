import { container } from "../container";
import { TYPES } from "../../types";
import { MatchPlayerRepository } from "../../repositories/match_player.repository";
import { MatchPlayerValidator } from "../../validators/match_player.validator";
import { MatchPlayerService } from "../../services/match_player.service";
import MatchPlayerController from "../../controllers/match_player.controller";

export function registerMatchPlayerModule() {
    container.singleton(TYPES.MatchPlayerRepository,
        () => new MatchPlayerRepository()
    );

    container.singleton(TYPES.MatchPlayerValidator,
        () => new MatchPlayerValidator()
    );

    container.singleton(TYPES.MatchPlayerService, () => new MatchPlayerService(
        container.get(TYPES.MatchPlayerValidator),
        container.get(TYPES.MatchPlayerRepository),
        container.get(TYPES.MatchRepository),
        container.get(TYPES.UserRepository),
        container.get(TYPES.NotificationService),
    ));

    container.singleton(TYPES.MatchPlayerController, () => new MatchPlayerController(
        container.get(TYPES.MatchPlayerService),
        container.get(TYPES.MatchService), // з match модуля
    ));
}
