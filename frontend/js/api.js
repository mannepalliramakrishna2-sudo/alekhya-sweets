// Firebase-only data helpers for customer, order, and contact flows.

async function requireFirebaseApi() {
  if (!window.alekhyaFirebase) {
    throw new Error('Firebase helpers are not loaded.');
  }
  if (!(await alekhyaFirebase.isConfigured())) {
    throw new Error('Firebase is not configured.');
  }
  return window.alekhyaFirebase;
}

window.alekhyaApi = {
  health: async () => ({
    ok: true,
    backend: 'firebase-only',
    database: 'Cloud Firestore'
  }),
  firebaseConfig: async () => ({
    ok: true,
    enabled: Boolean(window.ALEKHYA_FIREBASE_CONFIG),
    config: window.ALEKHYA_FIREBASE_CONFIG || null
  }),
  signup: async customer => {
    const firebaseApi = await requireFirebaseApi();
    return { ok: true, customer: await firebaseApi.signup(customer) };
  },
  login: async credentials => {
    const firebaseApi = await requireFirebaseApi();
    return { ok: true, customer: await firebaseApi.login(credentials.email, credentials.password) };
  },
  googleLogin: async () => {
    const firebaseApi = await requireFirebaseApi();
    return { ok: true, customer: await firebaseApi.googleLogin() };
  },
  saveCustomerProfile: async customer => {
    const firebaseApi = await requireFirebaseApi();
    return { ok: true, customer: await firebaseApi.saveCustomerProfile(customer) };
  },
  saveOrder: async order => {
    const firebaseApi = await requireFirebaseApi();
    return { ok: true, order: await firebaseApi.saveOrder(order) };
  },
  notifyOrder: async () => ({
    ok: true,
    automatic: false,
    notifications: [
      {
        channel: 'firebase-only',
        status: 'skipped',
        reason: 'Static Firebase Hosting cannot send automatic WhatsApp or SMTP messages. WhatsApp and email links are prepared on the success page.'
      }
    ]
  }),
  getOrders: async email => {
    const firebaseApi = await requireFirebaseApi();
    return { ok: true, orders: await firebaseApi.getOrders(email) };
  },
  saveContact: async message => {
    const firebaseApi = await requireFirebaseApi();
    return { ok: true, saved: await firebaseApi.saveContact(message) };
  }
};
