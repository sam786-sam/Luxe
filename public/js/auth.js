// D:\e commerce\public\js\auth.js (DEFINITIVE DEBUGGING VERSION)

async function setupAuthUI() {
  console.log('[Auth.js] Running setupAuthUI...');
  
  const userControlsContainer = document.getElementById('user-controls');

  if (!userControlsContainer) {
    console.error('[Auth.js] CRITICAL ERROR: The <div id="user-controls"> was not found in the HTML.');
    return;
  }
  console.log('[Auth.js] Found user-controls container.');

  try {
    console.log('[Auth.js] Fetching /auth/check...');
    const response = await fetch('/auth/check');
    console.log(`[Auth.js] /auth/check responded with status: ${response.status}`);

    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }

    const data = await response.json();
    console.log('[Auth.js] Received auth data:', data);

    userControlsContainer.innerHTML = ''; // Clear previous content

    // Always create and add the "Cart" link
    const cartLink = document.createElement('a');
    cartLink.href = '/cart.html';
    cartLink.textContent = 'Cart';
    userControlsContainer.appendChild(cartLink);

    // Check the data and decide which buttons to show
    if (data.authenticated) {
      console.log('[Auth.js] User is AUTHENTICATED. Showing welcome and logout.');
      const welcomeText = document.createElement('span');
      welcomeText.textContent = `Hi, ${data.user.name.split(' ')[0]}`;
      userControlsContainer.appendChild(welcomeText);

      const logoutButton = document.createElement('a');
      logoutButton.href = '/auth/logout';
      logoutButton.className = 'btn btn-secondary';
      logoutButton.textContent = 'Logout';
      userControlsContainer.appendChild(logoutButton);

    } else {
      console.log('[Auth.js] User is NOT authenticated. Showing login button.');
      const loginButton = document.createElement('a');
      loginButton.href = '/auth/google';
      loginButton.className = 'btn btn-primary';
      loginButton.textContent = 'Login with Google';
      userControlsContainer.appendChild(loginButton);
    }
    console.log('[Auth.js] UI setup complete.');

  } catch (error) {
    console.error('[Auth.js] Failed to setup auth UI:', error);
    
    // Fallback UI in case of network or server error
    userControlsContainer.innerHTML = `
      <a href="/cart.html">Cart</a>
      <a href="/auth/google" class="btn btn-primary">Login (Error)</a>
    `;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupAuthUI);
} else {
  setupAuthUI();
}