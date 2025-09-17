// public/js/productDetails.js (DEFINITIVE CORRECTED VERSION)

document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const productContainer = document.getElementById('product-detail');

  if (!productId) {
    window.location.href = '/';
    return;
  }

  try {
    const response = await fetch(`/api/products/${productId}`);
    if (!response.ok) throw new Error('Product not found');
    const product = await response.json();

    productContainer.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <div class="product-info">
        <h1>${product.name}</h1>
        <p class="product-price">₹${product.price}</p>
        <p>${product.description || 'No description available'}</p>
        <div class="action-buttons">
          <button id="add-to-cart" class="btn btn-secondary">Add to Cart</button>
          <button id="buy-now" class="btn btn-primary">Buy Now</button>
        </div>
      </div>
    `;

    document.getElementById('add-to-cart').addEventListener('click', () => {
      addToCart(productId);
    });

    document.getElementById('buy-now').addEventListener('click', () => {
      window.location.href = `/checkout.html?id=${productId}`;
    });

  } catch (error) {
    console.error('Error loading product:', error);
    productContainer.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center;">
        <h2>Product not found</h2>
        <a href="/" class="btn btn-primary">Continue Shopping</a>
      </div>
    `;
  }
});

async function addToCart(productId) {
  try {
    const res = await fetch('/api/cart/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId }),
      // --- THIS IS THE FIX ---
      credentials: 'include'
    });
    if (res.status === 401) {
      alert('Please log in to add items to your cart.');
      return;
    }
    const data = await res.json();
    alert(data.message || 'Added to cart!');
  } catch (err) {
    console.error('Add to cart failed:', err);
    alert('Failed to add to cart');
  }
}