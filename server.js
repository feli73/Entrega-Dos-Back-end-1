import express from 'express';
import productRouter from './routes/product-router.js';
import cartRouter from './routes/cart-router.js';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { engine } from 'express-handlebars';
import path from 'path';
import viewsRouter from './routes/views-router.js';
import socketHandler from './socket-handler.js';
import ProductManager from './manager/productManager.js';

const manager = new ProductManager('./data/productos.json');

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);




app.use(express.json());

app.use('/api/products', productRouter);
app.use('/api/carts', cartRouter);
app.use('/', viewsRouter);


app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.resolve('./views'));
app.use(express.static(path.resolve('./public')));




io.on('connection', (socket) => {
    console.log('Cliente conectado');



socket.on('nuevoProducto', async (data) => {
  console.log('Recibido nuevo producto:', data); 
  const nuevo = await manager.addProduct(data);
  console.log('Producto agregado:', nuevo); 
  const productosActualizados = await manager.getProducts();
  io.emit('updateProducts', productosActualizados);
});



socket.on('eliminarProducto', async (id) => {
  await manager.deleteProduct(id);
  const productosActualizados = await manager.getProducts();
  io.emit('updateProducts', productosActualizados);
});



});


socketHandler(io);

httpServer.listen(8080, () => console.log('Servidor escuchando en el puerto 8080'));


