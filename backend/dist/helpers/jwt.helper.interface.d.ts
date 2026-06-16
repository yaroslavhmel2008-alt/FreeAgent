export interface AccessTokenPayload {
    sub: string;
}
export interface IJwtHelper {
    signAccessToken(payload: AccessTokenPayload): string;
    signRefreshToken(payload: AccessTokenPayload): string;
    verifyRefreshToken(token: string): AccessTokenPayload;
}
//# sourceMappingURL=jwt.helper.interface.d.ts.map