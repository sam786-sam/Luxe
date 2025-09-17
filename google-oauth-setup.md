## Current Configuration
- **Client ID**: 560030986220-kr1u77ug7nsape5ej5h4ut8upiscqp9k.apps.googleusercontent.com
- **Expected Callback URL**: http://localhost:3000/auth/google/callback

## Steps to Fix the redirect_uri_mismatch Error:

### 1. Go to Google Cloud Console
- Visit: https://console.cloud.google.com/

### 2. Select Your Project
- Make sure you're in the correct project

### 3. Navigate to OAuth Consent Screen
- Go to "APIs & Services" → "OAuth consent screen"
- Make sure the app is configured properly

### 4. Navigate to Credentials
- Go to "APIs & Services" → "Credentials"
- Find your OAuth 2.0 Client ID

### 5. Edit the OAuth 2.0 Client ID
- Click on your OAuth 2.0 Client ID
- In the "Authorized redirect URIs" section, add:
  - `http://localhost:3000/auth/google/callback`
  - `http://localhost:54112/auth/google/callback` (if running on different port)

### 6. Save the Changes
- Click "Save"

### 7. Alternative URIs to Try
If the above doesn't work, try adding these URIs:
- `http://localhost:3000/auth/google/callback`
- `https://localhost:3000/auth/google/callback`
- `http://127.0.0.1:3000/auth/google/callback`