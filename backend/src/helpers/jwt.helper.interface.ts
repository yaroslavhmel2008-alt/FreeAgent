export interface AccessTokenPayload {
    sub: string;
    role?: string;
}

export interface IJwtHelper {
    signAccessToken(payload: AccessTokenPayload): string;
    signRefreshToken(payload: AccessTokenPayload): string;
    verifyRefreshToken(token: string): AccessTokenPayload;
}