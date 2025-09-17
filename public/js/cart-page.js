document.addEventListener('DOMContentLoaded', () => {
  renderCart();
});

const itemsContainer = document.getElementById('cart-items-container');
const summaryContainer = document.getElementById('cart-summary-container');
const totalPriceEl = document.getElementById('cart-total-price');

async function renderCart() {
  try {
    itemsContainer.innerHTML = '<p>Loading your cart...</p>';
    summaryContainer.style.display = 'none';

    const res = await fetch('/api/cart');
    if (res.status === 401) {
      itemsContainer.innerHTML = '<h3>Please <a href="/auth/google">log in</a> to view your cart.</h3>';
      return;
    }

    const cartItems = await res.json();
    if (cartItems.length === 0) {
      itemsContainer.innerHTML = '<h3>Your cart is empty.</h3><a href="/home.html" class="btn btn-primary">Continue Shopping</a>';
      return;
    }

    itemsContainer.innerHTML = '';
    let totalPrice = 0;

    cartItems.forEach(item => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'cart-item';
      itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p class="cart-item-price">₹${item.price} x ${item.quantity}</p>
        </div>
        <div class="cart-item-actions">
          <strong>₹${(item.price * item.quantity).toFixed(2)}</strong>
          <button class="btn-remove" data-id="${item.id}">Remove</button>
        </div>
      `;
      itemsContainer.appendChild(itemDiv);
      totalPrice += item.price * item.quantity;
    });

    totalPriceEl.innerText = totalPrice.toFixed(2);
    summaryContainer.style.display = 'block';

  } catch (error) {
    console.error('Error rendering cart:', error);
    itemsContainer.innerHTML = '<h3>Could not load your cart. Please try again.</h3>';
  }
}

itemsContainer.addEventListener('click', async (event) => {
  if (event.target.matches('.btn-remove')) {
    const productId = event.target.dataset.id;
    
    event.target.closest('.cart-item').remove();
    
    try {
      const res = await fetch(`/api/cart/${productId}`, { method: 'DELETE' });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.message);
      }
      await renderCart();
    } catch (err) {
      console.error('Error removing item:', err);
      alert('Failed to remove item. Please refresh the page.');
    }
  }
});
const checkoutBtn = summaryContainer.querySelector('button');
checkoutBtn.addEventListener('click', async () => {
  try {
    const authRes = await fetch('/auth/check');
    const authData = await authRes.json();
    if (!authData.authenticated) {
      alert('Please log in to proceed to checkout.');
      return;
    }
    const user = authData.user;

    const totalAmount = parseFloat(totalPriceEl.innerText);

    const createOrderRes = await fetch('/api/payment/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: Math.round(totalAmount * 100), 
        productId: 'cart_checkout'
      })
    });

    const orderData = await createOrderRes.json();
    if (!orderData.id) throw new Error(orderData.error || 'Failed to create payment order.');

    const options = {
      key: 'rzp_test_avoUVonQ9CHjyC',
      amount: orderData.amount,
      currency: 'INR',
      name: 'E-Commerce Store (Cart)',
      description: 'Payment for your entire cart',
      order_id: orderData.id,
      handler: function (response) {
        alert('Payment successful!');
        window.location.href = '/success.html';
      },
      prefill: {
        name: user.name,
        email: user.email,
      }
    };

    const rzp = new Razorpay(options);
    rzp.open();

  } catch (err) {
    console.error('Checkout failed:', err);
    alert('Checkout failed: ' + err.message);
  }
});