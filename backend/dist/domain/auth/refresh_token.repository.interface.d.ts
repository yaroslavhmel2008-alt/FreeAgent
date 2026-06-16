export interface IRefreshTokenRepository {
    create(userId: string, token: string): Promise<any>;
    findByToken(token: string): Promise<any>;
    deleteByToken(token: string): Promise<void>;
    deleteByUserId(userId: string): Promise<void>;
}
//# sourceMappingURL=refresh_token.repository.interface.d.ts.map