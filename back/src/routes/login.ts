import { comparePassword } from '../utils/passwords';
import type { RowDataPacket } from 'mysql2';
import parseUser from '../utils/parseUser';
import { Router } from 'express';

const router = Router();

router.post('/login', async (req, res) => {
    if (!req.body.username || !req.body.password) return res.status(400).json({ error: 'Los datos son incorrectos.' });
    if (req.session?.user === req.body.username) return res.json({ ok: true });

    const [rows] = await req.db.query<RowDataPacket[]>('SELECT * FROM maatz_panel WHERE username = ?', [req.body.username]);
    if (rows.length < 1) return res.status(400).json({ error: 'Los datos son incorrectos.' });

    const validPassword = await comparePassword(req.body.password, rows[0].password);
    if (!validPassword) return res.status(400).json({ error: 'Los datos son incorrectos.' });

    req.session!.user = await parseUser(rows[0]);

    if (req.session!.user.lastIp !== req.ip)
        req.db.query('UPDATE maatz_panel SET lastIp = ? WHERE id = ?', [req.ip, rows[0].id]);

    return res.json({ ok: true });
});

export default router;