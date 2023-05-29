import checkAuth from '../middlewares/checkAuth';
import type { RowDataPacket } from 'mysql2';
import { Router } from 'express';

let cache: Record<string, number> | null;

const router = Router();

router.get('/stats', checkAuth, async (req, res) => {
    if (!cache) {
        const [[{ users, vips, staffs }]] = await req.db.query<RowDataPacket[]>('SELECT (SELECT COUNT(*) FROM users) AS users, (SELECT COUNT(*) FROM users WHERE isVip > 0) AS vips, (SELECT COUNT(*) FROM users WHERE permission_level > 0) AS staffs');
        cache = { users, vips, staffs };
        setTimeout(() => (cache = null), 300e3);
    }

    return res.json({
        ...(cache || { users: 0, vips: 0, staffs: 0 }),
        ok: true
    });
});

export default router;