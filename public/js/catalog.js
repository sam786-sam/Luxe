// public/js/catalog.js (DEFINITIVE CORRECTED VERSION)

document.addEventListener('DOMContentLoaded', () => {
  fetchAndRenderProducts();
});

async function fetchAndRenderProducts() {
  const container = document.getElementById('products-container');
  if (!container) {
    console.error('Products container not found');
    return;
  }

  try {
    const response = await fetch('/api/products');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const products = await response.json();

    container.innerHTML = '';
    if (products.length === 0) {
      container.innerHTML = '<p>No products available</p>';
      return;
    }

    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-image-wrapper" data-id="${product.id}">
          <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'">
        </div>
        <div class.product-info">
          <h3>${product.name}</h3>
          <p class="product-price">₹${parseFloat(product.price).toFixed(2)}</p>
          <div class="product-actions">
            <button class="btn btn-secondary add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
            <button class="btn btn-primary buy-now-btn" data-id="${product.id}">Buy Now</button>
          </div>
        </div>
      `;
      container.appendChild(card);
    });

    container.addEventListener('click', handleContainerClick);

  } catch (error) {
    console.error('Error loading products:', error);
    container.innerHTML = '<p>Error loading products. Please try again.</p>';
  }
}

function handleContainerClick(event) {
  const productImageWrapper = event.target.closest('.product-image-wrapper');
  if (productImageWrapper) {
    const productId = productImageWrapper.dataset.id;
    window.location.href = `/productDetails.html?id=${productId}`;
    return;
  }
  handleProductActions(event);
}

function handleProductActions(event) {
  const button = event.target.closest('button');
  if (!button) return;

  const productId = button.dataset.id;
  if (button.classList.contains('add-to-cart-btn')) {
    addToCart(productId);
  } else if (button.classList.contains('buy-now-btn')) {
    window.location.href = `/checkout.html?id=${productId}`;
  }
}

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
    alert('Failed to add to cart. See console for details.');
  }
}