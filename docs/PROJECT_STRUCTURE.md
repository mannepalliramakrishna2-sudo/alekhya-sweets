# Project Structure

```text
alekhya-sweets-website/
├── frontend/                 # Website files served by Firebase Hosting
│   ├── index.html
│   ├── products.html
│   ├── checkout.html
│   ├── css/
│   ├── js/
│   └── assets/
├── backend/                  # Local preview server only
│   └── server.js
├── docs/                     # Setup notes
├── firestore.rules           # Firestore security rules
├── firestore.indexes.json    # Firestore indexes
├── firebase.json             # Firebase Hosting + Firestore config
├── package.json              # Local scripts and dependencies
└── .env.example              # Local Firebase config template
```

## Frontend

All customer-facing website files live in `frontend/`.

- Add or edit pages in `frontend/*.html`
- Add styles in `frontend/css/style.css`
- Add browser JavaScript in `frontend/js/`
- Add images/icons in `frontend/assets/`

Firebase Hosting publishes only this folder.

## Backend

The project is Firebase-only for live data. The `backend/server.js` file is only for local preview with `npm start`.

Customer, order, and contact data are saved directly to Firestore from the frontend using Firebase Auth.

## Commands

```bash
npm start
npm run check
npm run firebase:deploy
```
