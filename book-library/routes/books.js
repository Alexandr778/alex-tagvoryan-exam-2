import { Router } from 'express';
import * as controller from '../controllers/books.js';
import validation from '../middlewares/validation.js';
import * as schema from '../middlewares/schemas/books.schema.js';
import authorization from '../middlewares/authorization.js';

const router = Router();

router.use(authorization);

router.get('/', controller.getAll);
router.post('/', validation(schema.create), controller.create);
router.put('/:id', validation(schema.update), controller.update);
router.delete('/:id', controller.deleteBook);

export default router;