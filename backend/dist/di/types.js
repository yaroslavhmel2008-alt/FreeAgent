"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TYPES = void 0;
const TYPES = {
    // Repositories
    UserRepository: Symbol.for('UserRepository'),
    MatchRepository: Symbol.for('MatchRepository'),
    PitchRepository: Symbol.for('PitchRepository'),
    MatchPlayerRepository: Symbol.for('MatchPlayerRepository'),
    // Services
    UserService: Symbol.for('UserService'),
    MatchService: Symbol.for('MatchService'),
    PitchService: Symbol.for('PitchService'),
    MatchPlayerService: Symbol.for('MatchPlayerService'),
    // Validators
    UserValidator: Symbol.for('UserValidator'),
    MatchValidator: Symbol.for('MatchValidator'),
    PitchValidator: Symbol.for('PitchValidator'),
    MatchPlayerValidator: Symbol.for('MatchPlayerValidator'),
    // Helpers
    PasswordHelper: Symbol.for('PasswordHelper'),
    // Controllers
    UserController: Symbol.for('UserController'),
    MatchController: Symbol.for('MatchController'),
    PitchController: Symbol.for('PitchController'),
    MatchPlayerController: Symbol.for('MatchPlayerController'),
};
exports.TYPES = TYPES;
//# sourceMappingURL=types.js.map