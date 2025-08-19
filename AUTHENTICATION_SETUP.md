# Authentication Setup Guide

This guide will help you set up the complete authentication system for your "Get Me A Chai" application.

## 🔧 Environment Variables Setup

Create a `.env.local` file in your project root with the following variables:

```env
# NextAuth Configuration
NEXTAUTH_SECRET=your-nextauth-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# GitHub OAuth
GITHUB_ID=your-github-client-id
GITHUB_SECRET=your-github-client-secret

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Facebook OAuth
FACEBOOK_CLIENT_ID=your-facebook-client-id
FACEBOOK_CLIENT_SECRET=your-facebook-client-secret

# Database
MONGODB_URI=your-mongodb-connection-string

# Razorpay (for payments)
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret

# App URL
NEXT_PUBLIC_URL=http://localhost:3000
```

## 🔑 OAuth Provider Setup

### GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - **Application name**: Get Me A Chai
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Copy the Client ID and Client Secret to your `.env.local` file

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
5. Set up OAuth consent screen
6. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
7. Copy the Client ID and Client Secret to your `.env.local` file

### Facebook OAuth Setup

1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add Facebook Login product
4. Configure OAuth settings:
   - **Valid OAuth Redirect URIs**: `http://localhost:3000/api/auth/callback/facebook`
5. Copy the App ID and App Secret to your `.env.local` file

## 🚀 Features Included

### ✅ Authentication Methods
- **Email/Password Registration & Login**
  - Secure password hashing with bcrypt
  - Form validation and error handling
  - Auto-login after successful registration

- **Social OAuth Providers**
  - GitHub OAuth
  - Google OAuth
  - Facebook OAuth

### ✅ User Management
- Automatic user creation for OAuth users
- Profile picture and cover image generation
- Username generation from email
- Session management with JWT

### ✅ Security Features
- Password hashing with bcrypt
- JWT session strategy
- Secure credential validation
- Input validation and sanitization

### ✅ UI/UX Features
- Beautiful glass morphism design
- Responsive layout
- Loading states and error handling
- Form validation with real-time feedback
- Toggle between login and signup modes

## 🎨 UI Components

### Login/Signup Form
- Toggle between login and signup modes
- Real-time form validation
- Error message display
- Loading states
- Social provider buttons

### Form Fields
- **Name** (signup only)
- **Email** (with validation)
- **Password** (with strength requirements)
- **Confirm Password** (signup only)

### Social Login Buttons
- GitHub (dark theme)
- Google (blue theme)
- Facebook (blue theme)

## 🔄 Authentication Flow

### Email/Password Flow
1. User fills out form
2. Form validation runs
3. For signup: API call to `/api/auth/signup`
4. Password is hashed and stored
5. Auto-login with credentials
6. Redirect to dashboard

### OAuth Flow
1. User clicks social provider button
2. Redirect to provider's OAuth page
3. User authorizes application
4. Callback to NextAuth
5. User created/updated in database
6. Session established
7. Redirect to dashboard

## 🛠️ API Endpoints

### `/api/auth/signup` (POST)
- Creates new user account
- Validates input data
- Hashes password
- Returns user data (without password)

### `/api/auth/[...nextauth]` (GET/POST)
- Handles all NextAuth operations
- OAuth callbacks
- Session management
- Credential validation

## 🔒 Security Considerations

1. **Password Security**
   - Passwords are hashed using bcrypt
   - Minimum 6 character requirement
   - Secure comparison methods

2. **Session Security**
   - JWT-based sessions
   - 30-day session expiry
   - Secure token handling

3. **Input Validation**
   - Email format validation
   - Required field validation
   - XSS protection

4. **OAuth Security**
   - Secure callback URLs
   - Provider-specific security measures
   - User data validation

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Environment Variables**
   - Copy the example above to `.env.local`
   - Fill in your actual values

3. **Set up OAuth Providers**
   - Follow the provider-specific setup guides above

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Test Authentication**
   - Visit `http://localhost:3000/login`
   - Test both email/password and OAuth flows

## 🐛 Troubleshooting

### Common Issues

1. **OAuth Callback Errors**
   - Ensure callback URLs are exactly correct
   - Check environment variables are set properly

2. **Database Connection Issues**
   - Verify MongoDB connection string
   - Check network connectivity

3. **Password Authentication Issues**
   - Ensure bcryptjs is installed
   - Check password hashing in signup API

4. **Session Issues**
   - Verify NEXTAUTH_SECRET is set
   - Check NEXTAUTH_URL configuration

### Debug Mode
Set `NODE_ENV=development` to enable debug logging in NextAuth.

## 📝 Notes

- The system supports both OAuth and email/password authentication
- OAuth users get automatic profile pictures from DiceBear API
- Email/password users get default cover images from Unsplash
- All authentication methods redirect to the dashboard after successful login
- Session data includes user ID, username, and profile information
