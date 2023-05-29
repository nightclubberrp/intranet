import type { RequestHandler } from 'express';
import type { RowDataPacket } from 'mysql2';
import parseUser from '../utils/parseUser';

const cache = new Map<string, boolean>();

const checkAuth: RequestHandler = async (req, res, next) => {
    if (!req.session?.user) return res.status(401).json({ error: 'Unauthorized' });

    if (cache.has(req.session.user.id)) return next();

    const [rows] = await req.db.query<RowDataPacket[]>('SELECT * FROM maatz_panel WHERE id = ?', [req.session.user.id]);

    if (!rows[0]) {
        req.session = null;
        return res.status(401).json({ error: 'Unauthorized' });
    }

    req.session!.user = await parseUser(rows[0]);

    if (req.session!.user.lastIp !== req.ip)
        req.db.query('UPDATE maatz_panel SET lastIp = ? WHERE id = ?', [req.ip, req.session!.user.id]);

    setTimeout(() => cache.delete(req.session!.user.id), 240e3);

    return next();
};

export default checkAuth;