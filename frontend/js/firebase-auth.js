(function () {
  const state = {
    ready: null,
    enabled: false,
    auth: null,
    db: null
  };

  function firebaseUserToLocal(user, extra = {}) {
    const provider = user.providerData && user.providerData[0] ? user.providerData[0].providerId : 'password';
    return {
      uid: user.uid,
      name: extra.name || user.displayName || (user.email ? user.email.split('@')[0] : 'Customer'),
      email: user.email || extra.email || '',
      phone: extra.phone || user.phoneNumber || '',
      provider,
      emailVerified: Boolean(user.emailVerified)
    };
  }

  async function initFirebase() {
    if (!window.firebase || !window.firebase.auth) {
      console.info('Firebase SDK not loaded.');
      return false;
    }

    let payload = window.ALEKHYA_FIREBASE_CONFIG
      ? { enabled: true, config: window.ALEKHYA_FIREBASE_CONFIG }
      : null;

    if (!payload) {
      try {
        const res = await fetch('/api/firebase-config');
        payload = await res.json();
      } catch (error) {
        console.info('Could not load Firebase config:', error.message);
        return false;
      }
    }

    if (!payload || !payload.enabled || !payload.config) {
      console.info('Firebase is not configured. Add Firebase web app settings.');
      return false;
    }

    if (!firebase.apps.length) firebase.initializeApp(payload.config);
    state.auth = firebase.auth();
    state.db = firebase.firestore ? firebase.firestore() : null;
    await state.auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
    state.enabled = true;

    state.auth.onAuthStateChanged(user => {
      if (!user) return;
      const localUser = firebaseUserToLocal(user);
      localStorage.setItem('alekhya_user', JSON.stringify(localUser));
      if (typeof updateHeaderCounts === 'function') updateHeaderCounts();
    });

    return true;
  }

  async function requireAuth() {
    await state.ready;
    if (!state.enabled || !state.auth) {
      throw new Error('Firebase is not configured. Add Firebase web app values to .env and restart npm start.');
    }
    return state.auth;
  }

  async function requireDb() {
    await state.ready;
    if (!state.enabled || !state.db) {
      throw new Error('Firestore is not configured. Add Firebase config and include firebase-firestore.');
    }
    return state.db;
  }

  function customerDocId(customer) {
    return customer.uid || customer.firebaseUid || customer.email;
  }

  state.ready = initFirebase();

  window.alekhyaFirebase = {
    ready: state.ready,
    isConfigured: async () => {
      await state.ready;
      return state.enabled;
    },
    login: async (email, password) => {
      const auth = await requireAuth();
      const credential = await auth.signInWithEmailAndPassword(email, password);
      return firebaseUserToLocal(credential.user);
    },
    signup: async ({ name, email, phone, password }) => {
      const auth = await requireAuth();
      const credential = await auth.createUserWithEmailAndPassword(email, password);
      await credential.user.updateProfile({ displayName: name });
      return firebaseUserToLocal(credential.user, { name, phone });
    },
    googleLogin: async () => {
      const auth = await requireAuth();
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const credential = await auth.signInWithPopup(provider);
      return firebaseUserToLocal(credential.user);
    },
    getIdToken: async (forceRefresh = false) => {
      const auth = await requireAuth();
      if (!auth.currentUser) return '';
      return auth.currentUser.getIdToken(forceRefresh);
    },
    saveCustomerProfile: async customer => {
      const db = await requireDb();
      const id = customerDocId(customer);
      if (!id) throw new Error('Customer id is required.');
      const payload = {
        uid: customer.uid || customer.firebaseUid || '',
        firebaseUid: customer.uid || customer.firebaseUid || '',
        name: customer.name || '',
        email: customer.email || '',
        phone: customer.phone || '',
        provider: customer.provider || 'firebase',
        emailVerified: Boolean(customer.emailVerified),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      if (customer.address !== undefined) payload.address = customer.address || '';
      if (customer.lastOrderAt) payload.lastOrderAt = firebase.firestore.FieldValue.serverTimestamp();
      await db.collection('customers').doc(id).set(payload, { merge: true });
      return {
        id,
        uid: payload.uid,
        firebaseUid: payload.firebaseUid,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        provider: payload.provider,
        emailVerified: payload.emailVerified,
        address: payload.address || customer.address || ''
      };
    },
    saveOrder: async order => {
      const db = await requireDb();
      const orderId = order.orderId || `ALK${Date.now().toString().slice(-8)}`;
      const payload = {
        ...order,
        orderId,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      await db.collection('orders').doc(orderId).set(payload, { merge: true });
      return { ...order, orderId };
    },
    getOrders: async email => {
      const db = await requireDb();
      const snap = await db.collection('orders').where('customer.email', '==', email).get();
      return snap.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => {
          const at = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0;
          const bt = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0;
          return bt - at;
        });
    },
    saveContact: async message => {
      const db = await requireDb();
      await db.collection('contactMessages').add({
        ...message,
        status: 'New',
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    },
    resetPassword: async email => {
      const auth = await requireAuth();
      await auth.sendPasswordResetEmail(email);
    },
    logout: async () => {
      const auth = await requireAuth();
      await auth.signOut();
      localStorage.removeItem('alekhya_user');
    }
  };
})();
