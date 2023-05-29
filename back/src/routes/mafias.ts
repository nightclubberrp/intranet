import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { checkLevel } from '../middlewares/checkLevel';
import checkAuth from '../middlewares/checkAuth';
import { Router } from 'express';

const router = Router();

router.use(checkAuth, checkLevel(3));

router.get('/mafias', async (req, res) => {
    const [mafias] = await req.db.query<RowDataPacket[]>('SELECT mtz_mafias.groupid AS id, COALESCE(mtz_mafias.name, \"Desconocida\") AS name, mtz_mafias.aprove AS approved, COUNT(mtz_mafiasmiembros.groupid) AS members FROM mtz_mafias LEFT JOIN mtz_mafiasmiembros ON mtz_mafiasmiembros.groupid = mtz_mafias.groupid GROUP BY mtz_mafias.groupid');

    return res.json({
        mafias,
        ok: true
    });
});

router.use('/mafias/:id', async (req, res, next) => {
    if (!req.params.id)
        return res.status(400).json({ error: 'Bad request' });

    const [mafias] = await req.db.query<RowDataPacket[]>('SELECT groupid FROM mtz_mafias WHERE groupid = ?', [req.params.id]);
    if (mafias.length < 1)
        return res.status(404).json({ error: 'Mafia no encontrada.' });

    next();
});

router.route('/mafias/:id')
    .delete(async (req, res) => {
        if (!req.params.id) return res.status(400).json({ error: 'Bad request' });

        await req.db.query('DELETE FROM mtz_mafias WHERE groupid = ?', [req.params.id]);

        return res.json({ ok: true });
    })
    .patch(async (req, res) => {
        if (!req.params.id) return res.status(400).json({ error: 'Bad request' });
        if (typeof req.body.approved !== 'boolean') return res.status(400).json({ error: 'Bad request' });

        await req.db.query('UPDATE mtz_mafias SET aprove = ? WHERE groupid = ?', [req.body.approved, req.params.id]);

        return res.json({ ok: true });
    });

router.route('/mafias/:id/members')
    .get(async (req, res) => {
        if (!req.params.id) return res.status(400).json({ error: 'Bad request' });

        const [members] = await req.db.query<RowDataPacket[]>('SELECT U.id, U.name, M.identifier AS steam, M.rank FROM mtz_mafiasmiembros M JOIN users U ON U.identifier = M.identifier WHERE M.groupid = ?', [req.params.id]);

        return res.json({
            members,
            ok: true
        });
    })
    .post(async (req, res) => {
        if (typeof req.body.steam !== 'string' || typeof req.body.rank !== 'string')
            return res.status(400).json({ error: 'Bad request' });

        const [users] = await req.db.query<RowDataPacket[]>('SELECT identifier FROM users WHERE identifier = ?', [req.body.steam]);
        if (users.length < 1)
            return res.status(400).json({ error: 'Usuario no encontrado.' });

        await req.db.query('INSERT INTO mtz_mafiasmiembros (groupid, identifier, rank) VALUES (?, ?, ?)', [req.params.id, req.body.steam, req.body.rank]);

        return res.json({ ok: true });
    });

router.route('/mafias/:id/members/:steam')
    .patch(async (req, res) => {
        if (!req.params.steam || typeof req.body.rank !== 'number')
            return res.status(400).json({ error: 'Bad request' });

        const [users] = await req.db.query<ResultSetHeader>('UPDATE mtz_mafiasmiembros SET rank = ? WHERE identifier = ?', [req.body.rank, req.params.steam]);
        if (users.affectedRows < 1)
            return res.status(400).json({ error: 'Usuario no encontrado.' });

        return res.json({ ok: true });
    })
    .delete(async (req, res) => {
        if (!req.params.id || !req.params.steam) return res.status(400).json({ error: 'Bad request' });

        await req.db.query<RowDataPacket[]>('DELETE FROM mtz_mafiasmiembros WHERE groupid = ? AND identifier = ?', [req.params.id, req.params.steam]);

        return res.json({ ok: true });
    });

export default router;