import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AccessTokenPayload } from '../helpers/jwt.helper.interface';

export function authenticate(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Токен відсутній або має невірний формат'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const payload = jwt.verify(
            token,
            process.env.JWT_SECRET!
        ) as AccessTokenPayload;

        req.user = { id: payload.sub, role: payload.role };

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Токен невалідний або прострочений'
        });
    }
}