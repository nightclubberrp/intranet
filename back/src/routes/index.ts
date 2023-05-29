import { Router } from 'express';

import logout from './logout';
import mafias from './mafias';
import login from './login';
import stats from './stats';
import user from './user';

const router = Router();

router.get('/', (req, res) => {
    res.json({ ok: true });
});

router.use(login);
router.use(logout);
router.use(stats);
router.use(user);
router.use(mafias);

export default router;