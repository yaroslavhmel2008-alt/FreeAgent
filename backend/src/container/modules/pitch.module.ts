import { container } from "../container";
import { TYPES } from "../../types";
import { PitchRepository } from "../../repositories/pitch.repository";
import { PitchValidator } from "../../validators/pitch.validator";
import { PitchService } from "../../services/pitch.service";
import PitchController from "../../controllers/pitch.controller";

export function registerPitchModule() {
    container.singleton(TYPES.PitchRepository,
        () => new PitchRepository()
    );

    container.singleton(TYPES.PitchValidator,
        () => new PitchValidator()
    );

    container.singleton(TYPES.PitchService, () => new PitchService(
        container.get(TYPES.PitchValidator),
        container.get(TYPES.PitchRepository),
    ));

    container.singleton(TYPES.PitchController, () => new PitchController(
        container.get(TYPES.PitchService),
    ));
}
