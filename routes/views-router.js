import { Router } from 'express';
import ProductManager from '../manager/productManager.js';

const router = Router();
const manager = new ProductManager('./data/productos.json');

router.get('/', async (req, res) => {
  const products = await manager.getProducts();
  res.render('home', { products });
});

router.get('/realtimeproducts', async (req, res) => {
  const products = await manager.getProducts();
  res.render('realTimeProducts', { products });
});

export default router;