import { Router } from 'express';
import { 
    getAllProducts, 
    getProductById, 
    createProduct, 
    deleteProduct 
} from '../controllers/products.controller.js';
import { verificarToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/create', verificarToken, createProduct);
router.delete('/:id', verificarToken, deleteProduct);

export default router;
