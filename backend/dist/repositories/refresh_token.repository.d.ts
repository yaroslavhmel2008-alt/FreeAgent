import { IRefreshTokenRepository } from "../domain/auth/refresh_token.repository.interface";
export declare class RefreshTokenRepository implements IRefreshTokenRepository {
    create(userId: string, token: string): Promise<any>;
    findByToken(token: string): Promise<any>;
    deleteByToken(token: string): Promise<void>;
    deleteByUserId(userId: string): Promise<void>;
}
//# sourceMappingURL=refresh_token.repository.d.ts.map