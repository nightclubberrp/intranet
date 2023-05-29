import { RequestHandler } from 'express';

export function checkLevel(level: 1 | 2 | 3 | 4): RequestHandler {
    return (req, res, next) => {
        if ((req.session?.user.level || 0) <= level)
            return res.status(403).json({ error: 'Forbidden' });
        next();
    };
}