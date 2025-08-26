import fs from 'fs';

export default class ProductManager {
 constructor(path) {
    this.path = path;
 }


async getProducts(){
 try {
    if(fs.existsSync(this.path)) {
        const data = await fs.promises.readFile(this.path, 'utf-8');
        return JSON.parse(data);
    }
    return [];
 } catch (error) {
    console.error('Error al leer productos:', error);
    return []; 
} 

}



async getProductById(id) {

   const products = await this.getProducts();
   const numericId = parseInt(id);
   return products.find(p => p.id === numericId);
}



async addProduct(productData) {
  const products = await this.getProducts();

  const newId = products.length > 0 ? products[products.length - 1].id + 1 : 1;

  const newProduct = {
    id: newId,
    title: productData.title,
    description: productData.description,
    code: productData.code,
    price: productData.price,
    status: productData.status ?? true,
    stock: productData.stock,
    category: productData.category,
    thumbnails: productData.thumbnails ?? []
  };

    console.log('Agregando producto:', newProduct); 

  products.push(newProduct);

  await fs.promises.writeFile(this.path, JSON.stringify(products, null, 2));

  return newProduct;
}




async updateProduct(id, updates){
 const products = await this.getProducts();
 const index = products.findIndex(p => p.id.toString() === id.toString())
 if (index === -1) return null;

 products[index] = { ...products[index], ...updates };
 await fs.promises.writeFile(this.path, JSON.stringify(products, null, 2))
 return products[index];
}

async deleteProduct(id) {
    const products = await this.getProducts();
    const index = products.findIndex(p => p.id.toString() === id.toString());
    if (index === -1) return false;

   products.splice(index, 1);
   await fs.promises.writeFile(this.path, JSON.stringify(products, null, 2))
   return true;
}







}