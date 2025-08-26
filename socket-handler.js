export default function socketHandler(io) {
  io.on('connection', socket => {
    console.log('Nuevo cliente conectado');

    socket.on('nuevoProducto', producto => {

        io.emit('actualizarProductos', producto);
    });

    socket.on('disconnect', () => {
      console.log('Cliente desconectado');
    });
  });
}
