import { Router } from 'express';
import * as controller from '../controllers/auth.js';
import validation from '../middlewares/validation.js';
import * as schema from '../middlewares/schemas/auth.schema.js';
import authorization from '../middlewares/authorization.js';

const router = Router();

router.post('/register', validation(schema.register), controller.register);
router.post('/login', validation(schema.login), controller.login);
router.get('/profile', authorization, controller.profile);

export default router;