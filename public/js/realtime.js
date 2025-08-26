const socket = io();

const form = document.getElementById('productForm');
const list = document.getElementById('productList');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = {
    title: form.title.value,
    price: parseFloat(form.price.value)
  };
  socket.emit('nuevoProducto', data);
  form.reset();
});

socket.on('updateProducts', (products) => {
  list.innerHTML = '';
  products.forEach(p => {
    const li = document.createElement('li');
    li.innerHTML = `${p.title} - $${p.price} <button onclick="deleteProduct(${p.id})">Eliminar</button>`;
    li.setAttribute('data-id', p.id);
    list.appendChild(li);
  });
});

function deleteProduct(id) {
  socket.emit('eliminarProducto', id);
}


