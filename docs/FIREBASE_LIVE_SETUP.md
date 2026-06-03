# Firebase Live Website Setup

This project is ready for Firebase Hosting using project:

```text
alekhya-sweets-website
```

Your intended live domain:

```text
www.ASAB.com
```

## Deploy

Login to Firebase CLI:

```bash
npx firebase-tools login
```

Deploy Hosting and Firestore rules:

```bash
npm run firebase:deploy
```

## Custom domain

In Firebase Console:

1. Hosting
2. Add custom domain
3. Enter `www.ASAB.com`
4. Add the TXT record Firebase gives you at your domain registrar
5. Add the DNS records Firebase gives you for Hosting
6. Wait for SSL certificate provisioning

Firebase's custom domain flow shows the exact DNS records for your domain. Follow those values from the console.

## Firebase Auth domains

In Firebase Console:

1. Authentication
2. Settings
3. Authorized domains
4. Add:

```text
www.asab.com
asab.com
alekhya-sweets-website.web.app
alekhya-sweets-website.firebaseapp.com
```

Also enable:

- Authentication > Sign-in method > Email/Password
- Authentication > Sign-in method > Google, if you want Google login

## Live data

The hosted static site uses Firebase Auth and Firestore directly for:

- `customers`
- `orders`
- `contactMessages`

The local Express server only previews the same static website. Customer, order, and contact data all run on Firebase.
