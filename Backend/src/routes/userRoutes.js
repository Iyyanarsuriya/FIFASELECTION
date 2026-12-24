import { Router } from 'express';
import {
  createUser,
  loginUser,
  getUsers,
  getUserById,
} from '../controllers/userController.js';

const router = Router();

router.post('/register', createUser);
router.post('/login', loginUser);
router.get('/', getUsers);
router.get('/:id', getUserById);

export default router;
