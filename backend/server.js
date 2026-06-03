const path = require('path');
const express = require('express');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const app = express();
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';
const frontendDir = path.join(__dirname, '..', 'frontend');

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || '',
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.FIREBASE_PROJECT_ID || '',
  appId: process.env.FIREBASE_APP_ID || '',
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
  measurementId: process.env.FIREBASE_MEASUREMENT_ID || ''
};

app.use(express.json({ limit: '1mb' }));
app.use(express.static(frontendDir));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    backend: 'firebase-only',
    database: 'Cloud Firestore'
  });
});

app.get('/api/firebase-config', (_req, res) => {
  const enabled = Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
  );
  res.json({ ok: true, enabled, config: enabled ? firebaseConfig : null });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(frontendDir, 'index.html'));
});

const server = app.listen(port, host, () => {
  console.log(`Alekhya Sweets site running at http://${host}:${port}`);
  console.log('Database: Firebase Cloud Firestore');
  console.log(`Firebase config: http://${host}:${port}/api/firebase-config`);
});

server.on('error', error => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Your website may already be running at http://${host}:${port}`);
    console.error(`Stop the existing server first, or start this one on another port with PORT=4174 npm start`);
    process.exit(1);
  }
  throw error;
});
