const productsContainer = document.getElementById('products-container');

fetch('/api/products')
  .then(res => res.json())
  .then(products => {
    productsContainer.innerHTML = '';
    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <img src="${product.imageUrl}" alt="${product.name}" onerror="this.src='/images/placeholder.jpg'" />
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="location.href='/product-details.html?id=${product.id}'">Buy Now</button>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      `;
      productsContainer.appendChild(card);
    });
  })
  .catch(err => {
    productsContainer.innerHTML = `<p>Error loading products</p>`;
    console.error('Fetch error:', err);
  });

function addToCart(productId) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (!cart.includes(productId)) {
    cart.push(productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  } else {
    alert('Already in cart');
  }
}