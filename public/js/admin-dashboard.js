document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadUsers();

    document.getElementById('add-product-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const newProduct = {
            name: document.getElementById('new-product-name').value,
            description: document.getElementById('new-product-desc').value,
            price: document.getElementById('new-product-price').value,
            image: document.getElementById('new-product-image').value,
        };

        try {
            const res = await fetch('/api/admin/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newProduct)
            });
            const data = await res.json();
            if (data.success) {
                loadProducts(); 
                e.target.reset(); 
            } else {
                alert('Error adding product: ' + data.message);
            }
        } catch (err) {
            alert('A server error occurred while adding the product.');
        }
    });
    
    
    document.getElementById('logout-btn').addEventListener('click', async () => {
        await fetch('/api/admin/logout', { method: 'POST' });
        window.location.href = '/admin-login.html';
    });
});


async function loadProducts() {
    const res = await fetch('/api/products'); 
    const products = await res.json();
    const tableBody = document.querySelector('#products-table tbody');
    tableBody.innerHTML = '';
    products.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${p.name}</td>
            <td>₹${p.price}</td>
            <td><button class="btn btn-delete" data-id="${p.id}">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });
}

async function loadUsers() {
    const res = await fetch('/api/admin/users');
    const users = await res.json();
    const tableBody = document.querySelector('#users-table tbody');
    tableBody.innerHTML = '';
    users.forEach(u => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${new Date(u.created_at).toLocaleDateString()}</td>
        `;
        tableBody.appendChild(row);
    });
}


document.querySelector('#products-table').addEventListener('click', async (e) => {
    if (e.target.matches('.btn-delete')) {
        const productId = e.target.dataset.id;
        if (confirm('Are you sure you want to delete this product?')) {
            const res = await fetch(`/api/admin/products/${productId}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success) {
                loadProducts(); 
            } else {
                alert('Error deleting product: ' + data.message);
            }
        }
    }
});