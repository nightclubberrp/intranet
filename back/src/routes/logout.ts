import { Router } from 'express';

const router = Router();

router.get('/logout', (req, res) => {
    req.session = null;
    return res.json({ ok: true });
});

export default router;