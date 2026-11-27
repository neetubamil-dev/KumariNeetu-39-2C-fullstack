async function loadProducts() {
  const response = await fetch('/api/products');
  const products = await response.json();
  document.querySelector('#products').innerHTML = products.map(product => `
    <article class="product"><h2>${product.name}</h2><p>${product.description}</p>
    <p class="price">Rs. ${product.price}</p></article>`).join('');
}
loadProducts();