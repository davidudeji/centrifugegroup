# SPEC.md — Centrifugegroup Admin Authentication

## 1. Project Overview

Implement a simple, functional authentication system for the Centrifugegroup website's admin dashboard.

The authentication system must use **hardcoded credentials** rather than a database, API, or third-party authentication provider.

The objective is to ensure that only someone with the correct administrator credentials can access the admin dashboard and its management features.

If an admin login page does not already exist, create one.

## 2. Authentication Requirements

### Login Page

Create a dedicated admin login page if one does not already exist.

Suggested route:

`/admin/login`

The login page should have:

- Centrifugegroup logo.
- Heading: "Admin Portal".
- Supporting text: "Sign in to manage your website."
- Username input field.
- Password input field.
- Show/hide password functionality.
- Sign In button.
- Inline validation and authentication error messages.
- Loading state when submitting credentials.

### Hardcoded Credentials

Store the administrator credentials in a dedicated authentication configuration file.

Example:

```typescript
export const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'CHANGE_THIS_PASSWORD'
};
```

Use these credentials for authentication without making database requests.

Do not expose the actual password in the login interface.

### Login Behaviour

When the administrator submits the login form:

1. Validate that both fields are populated.
2. Compare the entered username against the configured username.
3. Compare the entered password against the configured password.
4. If both credentials match, establish an authenticated session.
5. Redirect the administrator to `/admin` or the existing admin dashboard route.
6. If credentials are incorrect, display:

   "Invalid username or password. Please try again."

7. Prevent unauthenticated users from accessing protected admin routes.

## 3. Session Management

Implement session persistence so that refreshing the browser does not immediately log the administrator out.

Requirements:

- Maintain authentication state across page refreshes.
- Redirect authenticated administrators away from the login page to the dashboard.
- Redirect unauthenticated visitors attempting to access admin routes to `/admin/login`.
- Implement a logout function.
- Clear authentication state when the administrator logs out.
- After logout, redirect to `/admin/login`.

Use the project's existing authentication/session architecture if one exists.

For a frontend-only implementation, sessionStorage can be used to maintain the session for the current browser tab.

Do not store the administrator's plaintext password in sessionStorage or localStorage.

## 4. Route Protection

Protect all admin-related routes, including:

- `/admin`
- `/admin/products`
- `/admin/orders`
- `/admin/inventory`
- `/admin/settings`
- Any other existing admin management routes.

Implement a reusable authentication guard or protected-route mechanism.

The guard must verify authentication before rendering protected admin content.

Do not rely solely on hiding dashboard links or buttons.

## 5. Admin Dashboard Integration

Preserve the existing Centrifugegroup admin dashboard and all its functionality.

After successful authentication:

- Load the existing admin dashboard.
- Preserve existing navigation and sidebar.
- Preserve product management.
- Preserve order management.
- Preserve inventory management.
- Preserve existing website content management features.

Add a logout option to the admin sidebar or account menu.

Do not redesign or unnecessarily restructure the existing dashboard.

## 6. Login Page Design

Follow the existing Centrifugegroup brand identity.

Design direction:

- Professional enterprise appearance.
- Clean, minimal layout.
- White or light-neutral background.
- Existing brand blue and orange accents.
- Clear typography and spacing.
- Responsive on desktop, tablet, and mobile.
- Subtle transitions and hover states.
- Accessible form labels and keyboard navigation.

Avoid unnecessary animations, decorative elements, and excessive gradients.

The login experience should feel like a professional enterprise content management system.

## 7. Security Considerations

Important: A hardcoded frontend username and password is suitable only for a private, low-risk prototype or temporary internal tool.

It is NOT secure authentication for a publicly deployed website.

Because frontend JavaScript is downloadable, anyone with technical knowledge can inspect the application bundle and discover hardcoded credentials. Client-side route guards can also be bypassed.

For the requested implementation:

- Do not display credentials anywhere in the UI.
- Do not place credentials in publicly accessible HTML.
- Do not store plaintext passwords in browser storage.
- Avoid exposing sensitive authentication details in console logs.
- Do not claim that frontend-only route protection secures admin APIs or content.

**Security upgrade recommendation:** If the admin dashboard is deployed publicly, move credential verification to a server-side environment using environment variables and secure, HttpOnly session cookies. This can still be implemented without a database.

## 8. Technical Implementation

Before implementing:

1. Inspect the existing Centrifugegroup project structure.
2. Identify the frontend framework and routing architecture.
3. Locate the existing admin dashboard.
4. Identify existing authentication utilities, if any.
5. Reuse existing components and styling conventions where appropriate.

Then implement:

- Admin login page.
- Hardcoded credential configuration.
- Authentication service or utility.
- Authentication state management.
- Protected route guard.
- Logout functionality.
- Login and logout redirects.

Use the project's existing framework and dependencies. Do not introduce unnecessary authentication libraries or database dependencies.

## 9. Acceptance Criteria

The implementation is complete when:

- [ ] An admin login page exists at `/admin/login`.
- [ ] The administrator can log in using the configured hardcoded credentials.
- [ ] Incorrect credentials are rejected.
- [ ] Empty fields are validated.
- [ ] Successful login redirects to the admin dashboard.
- [ ] Refreshing the page preserves the active session.
- [ ] Direct access to admin routes requires authentication.
- [ ] Unauthenticated visitors are redirected to the login page.
- [ ] Authenticated visitors cannot unnecessarily access the login page.
- [ ] Logout clears the session.
- [ ] Logout redirects to the login page.
- [ ] Existing dashboard functionality remains intact.
- [ ] The login page is responsive and consistent with Centrifugegroup branding.
- [ ] No database or third-party authentication service is introduced.

## 10. Implementation Constraints

- No database.
- No Supabase.
- No Firebase.
- No Auth0.
- No third-party authentication provider.
- No unnecessary dependencies.
- No redesign of the existing admin dashboard.
- Preserve all existing website functionality.

**Final objective:** Deliver a working, minimal administrator login experience that protects the Centrifugegroup admin interface using hardcoded credentials, while keeping the implementation simple and compatible with the existing website architecture.