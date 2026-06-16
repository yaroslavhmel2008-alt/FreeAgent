import type { AccessTokenPayload, IJwtHelper } from './jwt.helper.interface';
export declare class JwtHelper implements IJwtHelper {
    private readonly secret;
    private readonly expiresIn;
    constructor();
    signAccessToken(payload: AccessTokenPayload): string;
    signRefreshToken(payload: AccessTokenPayload): string;
    verifyRefreshToken(token: string): AccessTokenPayload;
}
//# sourceMappingURL=jwt.helper.d.ts.map