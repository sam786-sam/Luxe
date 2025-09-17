// D:\e commerce\public\js\cart.js (DEFINITIVE VERSION WITH REMOVE FUNCTION)

document.addEventListener('DOMContentLoaded', () => {
  // This is the main function that builds the cart page.
  fetchAndRenderCart();
});

async function fetchAndRenderCart() {
  const container = document.getElementById('cart-items-container');
  const totalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  let cartItems = [];

  try {
    const res = await fetch('/api/cart');
    if (!res.ok) {
      if (res.status === 401) window.location.href = '/';
      throw new Error('Could not fetch cart.');
    }
    cartItems = await res.json();
    renderCartUI();
  } catch (err) {
    container.innerHTML = '<p>Error loading your cart. Please try again.</p>';
    console.error(err);
  }

  function renderCartUI() {
    container.innerHTML = '';
    if (!cartItems || cartItems.length === 0) {
      container.innerHTML = '<p>Your cart is empty.</p>';
      checkoutBtn.disabled = true;
      totalEl.innerText = '0.00';
      return;
    }

    let total = 0;
    cartItems.forEach(item => {
      const itemElement = document.createElement('div');
      itemElement.className = 'cart-item';
      // The data-id attribute holds the UNIQUE id of the item in the cart table.
      itemElement.setAttribute('data-id', item.cartItemId);
      itemElement.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="item-details">
          <h3>${item.name}</h3>
          <p>₹${item.price} × ${item.quantity}</p>
        </div>
        <button class="btn-remove">Remove</button>
      `;
      container.appendChild(itemElement);
      total += item.price * item.quantity;
    });

    totalEl.innerText = total.toFixed(2);
    checkoutBtn.disabled = false;
  }

  // Handle Remove Button Clicks
  container.addEventListener('click', async (event) => {
    if (event.target.classList.contains('btn-remove')) {
      const cartItemElement = event.target.closest('.cart-item');
      const cartItemId = cartItemElement.dataset.id;
      
      if (!confirm('Are you sure you want to remove this item?')) return;

      try {
        const res = await fetch(`/api/cart/remove/${cartItemId}`, { method: 'DELETE' });
        const result = await res.json();
        if (result.success) {
          // Remove the item from our local array and re-render the UI
          cartItems = cartItems.filter(item => item.cartItemId != cartItemId);
          renderCartUI();
        } else {
          alert(result.message || 'Failed to remove item.');
        }
      } catch (err) {
        alert('An error occurred. Could not remove item.');
      }
    }
  });

  checkoutBtn.addEventListener('click', () => {
    if (cartItems.length > 0) {
      const firstProductId = cartItems[0].id; // The ID of the product itself
      window.location.href = `/checkout.html?id=${firstProductId}`;
    } else {
      alert("Your cart is empty.");
    }
  });
}