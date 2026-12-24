import { Router } from 'express';
import { createPlayer, getPlayers } from '../controllers/playerController.js';

const router = Router();

router.get('/', getPlayers);
router.post('/', createPlayer);

export default router;
