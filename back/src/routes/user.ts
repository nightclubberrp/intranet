import type { RowDataPacket, ResultSetHeader } from 'mysql2/promise';
import checkAuth from '../middlewares/checkAuth';
import { Router } from 'express';

const router = Router();

router.get('/user', checkAuth, (req, res) => {
    return res.json({
        user: {
            ...req.session!.user,
            lastIp: undefined
        },
        ok: true
    });
});

router.use('/users/:steam', checkAuth, (req, res, next) => {
    if (!req.params.steam) return res.status(400).json({ error: 'Usuario no encontrado.' });
    if (!req.params.steam.toLowerCase().replace('steam:', '').match(/^[a-f0-9]+$/gi)?.[0]) return res.status(400).json({ error: 'Usuario no encontrado.' });
    next();
});

router.get('/users/:steam', async (req, res) => {
    const steam = 'steam:' + req.params.steam.toLowerCase().replace('steam:', '');

    const [users] = await req.db.query<RowDataPacket[]>('SELECT name, identifier, license, discordId, firstname, lastname, phone_number, dateofbirth, height, sex, job, job_grade, accounts FROM users WHERE identifier = ?', [steam]);

    if (users.length < 1)
        return res.status(404).json({ error: 'Usuario no encontrado.' });

    return res.json({
        user: users[0],
        ok: true
    });
});

router.get('/users/:steam/properties', async (req, res) => {
    const steam = 'steam:' + req.params.steam.toLowerCase().replace('steam:', '');

    const conn = await req.db.getConnection();
    await conn.beginTransaction();
    const [vehicles] = await conn.query<RowDataPacket[]>('SELECT stored, garage_name, vehiclename, plate, job FROM owned_vehicles WHERE owner = ?', [steam]);
    const [houses] = await conn.query<RowDataPacket[]>('SELECT id, name, price, rented FROM owned_properties WHERE owner = ?', [steam]);
    await conn.commit();
    conn.release();

    return res.json({
        vehicles,
        houses,
        ok: true
    });
});

router.delete('/users/:steam/properties/:type(vehicle|house)/:id', async (req, res) => {
    const steam = 'steam:' + req.params.steam.toLowerCase().replace('steam:', '');

    if (req.params.type === 'vehicle')
        await req.db.query<ResultSetHeader>('DELETE FROM owned_vehicles WHERE owner = ? AND plate = ?', [steam, req.params.id]);
    else if (req.params.type === 'house')
        await req.db.query<ResultSetHeader>('DELETE FROM owned_properties WHERE owner = ? AND id = ?', [steam, req.params.id]);

    return res.json({ ok: true });
});

const actions = ['note', 'kick', 'tempWarn', 'warn', 'blacklist', 'unban', 'wipe'];

router.post('/users/:steam/actions', async (req, res) => {
    if (typeof req.body.type !== 'string' || actions.includes(req.body.type.toLowerCase())) return res.status(400).json({ error: 'Acción inválida.' });
    const steam = 'steam:' + req.params.steam.toLowerCase().replace('steam:', '');

    const [users] = await req.db.query<RowDataPacket[]>('SELECT identifier FROM users WHERE identifier = ?', [steam]);

    if (users.length < 1)
        return res.status(404).json({ error: 'Usuario no encontrado.' });

    // handle actions

    return res.json({ ok: true });
});

export default router;