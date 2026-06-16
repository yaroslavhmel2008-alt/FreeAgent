import { container } from "../container";
import { TYPES } from "../../types";
import { MatchRepository } from "../../repositories/match.repository";
import { MatchValidator } from "../../validators/match.validator";
import { MatchService } from "../../services/match.service";
import MatchController from "../../controllers/match.controller";

export function registerMatchModule() {
    container.singleton(TYPES.MatchRepository,
        () => new MatchRepository()
    );

    container.singleton(TYPES.MatchValidator,
        () => new MatchValidator()
    );

    container.singleton(TYPES.MatchService, () => new MatchService(
        container.get(TYPES.MatchRepository),
        container.get(TYPES.MatchValidator),
        container.get(TYPES.PitchRepository), // з pitch модуля
    ));

    container.singleton(TYPES.MatchController, () => new MatchController(
        container.get(TYPES.MatchService),
    ));
}