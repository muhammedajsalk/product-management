import { Router } from 'express';
import * as productController from '../controllers/product.controller';
import { upload } from '../middlewares/upload.middleware';

const router = Router();

router.post('/', upload.single('image'), productController.create);
router.get('/', productController.getAll);
router.get('/:id', productController.getOne);
router.put('/:id', upload.single('image'), productController.update);
router.delete('/:id', productController.remove);

export default router;
