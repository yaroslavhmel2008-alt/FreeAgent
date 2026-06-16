import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';
import type { AccessTokenPayload, IJwtHelper } from './jwt.helper.interface';

export class JwtHelper implements IJwtHelper {
    private readonly secret: string;
    private readonly expiresIn: SignOptions['expiresIn'];

    constructor() {
        const secret = process.env.JWT_SECRET?.trim();
        if (!secret) {
            throw new Error('JWT_SECRET environment variable is required');
        }
        this.secret = secret;
        const raw = process.env.JWT_EXPIRES_IN?.trim();
        this.expiresIn = (raw && raw.length > 0 ? raw : '15m') as SignOptions['expiresIn'];
    }

    signAccessToken(payload: AccessTokenPayload): string {
        return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
    }

    signRefreshToken(payload: AccessTokenPayload): string {
        return jwt.sign(payload, this.secret, { expiresIn: '7d' });
    }

    verifyRefreshToken(token: string): AccessTokenPayload {
        return jwt.verify(token, this.secret) as AccessTokenPayload;
    }

}
