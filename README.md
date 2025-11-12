# Authentication Module

This module contains authentication-related components and logic.

## Features

- Email/Password login with validation
- Google OAuth login (placeholder for integration)
- Protected routes
- Persistent authentication state
- Logout functionality

## Setup

### Backend API Integration

Update the API endpoints in `src/api/auth.ts`:

```typescript
// Login endpoint
POST /auth/login
Body: { email: string, password: string }
Response: { user: User, token: string, refreshToken?: string }

// Google login endpoint
POST /auth/google
Body: { token: string }
Response: { user: User, token: string, refreshToken?: string }
```

### Google OAuth Integration

To integrate Google OAuth:

1. Create a project in [Google Cloud Console](https://console.cloud.google.com/)
2. Enable Google+ API
3. Create OAuth 2.0 credentials
4. Install Google Identity Services:

   ```bash
   pnpm add @react-oauth/google
   ```

5. Update `src/main.tsx`:

   ```typescript
   import { GoogleOAuthProvider } from '@react-oauth/google';

   <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
     <App />
   </GoogleOAuthProvider>;
   ```

6. Update `src/modules/auth/Login.tsx` with actual Google login:

   ```typescript
   import { useGoogleLogin } from '@react-oauth/google';

   const login = useGoogleLogin({
     onSuccess: async (response) => {
       await googleLoginMutation.mutateAsync(response.access_token);
     },
   });
   ```

## Usage

### Login Page

Navigate to `/login` to access the login page.

### Protected Routes

Wrap components with `ProtectedRoute`:

```typescript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### Check Authentication

Use the `useAuth` hook:

```typescript
const { user, isAuthenticated, isLoading, logout } = useAuth();
```

## Testing

For development/testing purposes, the current implementation uses mock responses. Replace with actual API calls in production.
