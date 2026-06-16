import { IMatchPlayer } from "../domain/match_player/match_player.interface";
import { IMatchPlayerService } from "../domain/match_player/match_player.service.interface";
import { IMatchPlayerValidator } from "../domain/match_player/match_player.validator.interface";
import { IMatchPlayerRepository } from "../domain/match_player/match_player.repository.interface";
import { IMatchRepository } from "../domain/match/match.repository.interface";
import { IUserRepository } from "../domain/user/user.repository.interface";
import { INotificationService } from "../domain/notification/notification.service.interface";
export declare class MatchPlayerService implements IMatchPlayerService {
    private matchPlayerValidator;
    private matchPlayerRepository;
    private matchRepository;
    private userRepository;
    private notificationService;
    constructor(matchPlayerValidator: IMatchPlayerValidator, matchPlayerRepository: IMatchPlayerRepository, matchRepository: IMatchRepository, userRepository: IUserRepository, notificationService: INotificationService);
    createMatchPlayer(data: IMatchPlayer): Promise<any>;
    getPlayersByMatch(matchId: string): Promise<any>;
    getOne(id: string): Promise<any>;
    updateMatchPlayer(id: string, data: Partial<IMatchPlayer>): Promise<any>;
    deleteMatchPlayer(id: string): Promise<any>;
    leaveMatch(userId: string, matchId: string): Promise<any>;
}
//# sourceMappingURL=match_player.service.d.ts.map