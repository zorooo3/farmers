import {
  isSignInWithEmailLink,
  onAuthStateChanged,
  sendSignInLinkToEmail,
  signInWithEmailLink,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { handleFirestoreError, OperationType } from './firestoreErrors';

const EMAIL_KEY = 'fe.emailForSignIn';

const CROPS = new Set(['tomato', 'onion', 'potato', 'wheat', 'paddy', 'ragi', 'maize', 'chilli']);
const DISTRICTS = new Set(['kolar', 'mandya', 'belagavi', 'raichur', 'karnal', 'ludhiana', 'agra', 'jaipur']);
const QUALITIES = new Set(['good', 'medium', 'low']);
const LANGS = new Set(['en', 'hi', 'kn']);
const MODES = new Set(['farmer', 'buyer']);
const TRANSPORTS = new Set(['pickup', 'deliver']);
const SAMPLE_NEEDS = new Set(['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8']);

export interface CloudNeed {
  id: string;
  cloud: true;
  buyerUid: string;
  business: string;
  crop: string;
  quantity: number;
  filledQty: number;
  quality: string;
  price: number;
  district: string;
  date: string;
  transport: string;
  closed: boolean;
  lastOrderId: string;
  time: number;
}

export interface CloudOrder {
  id: string;
  cloud: true;
  number: number;
  farmerUid: string;
  buyerUid: string;
  crop: string;
  quantity: number;
  quality: string;
  district: string;
  buyerId?: string;
  needId?: string;
  business?: string;
  buyerDistrict?: string;
  transport?: string;
  price: number;
  distanceKm: number;
  netMoney: number;
  low: number;
  high: number;
  step: number;
  time: number;
}

export interface ProfilePayload {
  lang: string;
  mode: string;
  listing: {
    crop: string | null;
    qtyText: string;
    quality: string | null;
    district: string | null;
  };
  skipped: string[];
}

declare global {
  interface Window {
    FE?: {
      state: {
        lang: string;
        mode: string;
        listing: {
          crop: string | null;
          qtyText: string;
          quality: string | null;
          district: string | null;
        };
        orders: CloudOrder[];
        needs: CloudNeed[];
        skipped: string[];
      };
      onCloudUpdate?: (kind: string) => void;
    };
    FECloud?: typeof cloudApi;
  }
}

let currentUser: User | null = null;
let authReady = false;
let profileExists = false;
let saveTimer: number | null = null;
let unsubscribers: Unsubscribe[] = [];

let openNeedsMap = new Map<string, CloudNeed>();
let myNeedsMap = new Map<string, CloudNeed>();
let farmerOrdersMap = new Map<string, CloudOrder>();
let buyerOrdersMap = new Map<string, CloudOrder>();

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function makeNumericId(prefix: string): string {
  const rand = Math.floor(100 + Math.random() * 900);
  return `${prefix}${Date.now()}${rand}`;
}

function toMs(val: unknown): number {
  if (val && typeof val === 'object' && 'toMillis' in val && typeof (val as { toMillis: () => number }).toMillis === 'function') {
    return (val as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

function notify(kind: string): void {
  window.dispatchEvent(new CustomEvent('fe:cloud', { detail: { kind } }));
}

function mergeNeeds(): CloudNeed[] {
  const merged = new Map<string, CloudNeed>();
  openNeedsMap.forEach((v, k) => merged.set(k, v));
  myNeedsMap.forEach((v, k) => merged.set(k, v));
  return Array.from(merged.values()).sort((a, b) => b.time - a.time);
}

function mergeFarmerOrders(): CloudOrder[] {
  return Array.from(farmerOrdersMap.values()).sort((a, b) => b.time - a.time);
}

function mergeBuyerOrders(): CloudOrder[] {
  return Array.from(buyerOrdersMap.values()).sort((a, b) => b.time - a.time);
}

function sanitizeProfile(state: ProfilePayload) {
  return {
    lang: LANGS.has(state.lang) ? state.lang : 'en',
    mode: MODES.has(state.mode) ? state.mode : 'farmer',
    listingCrop: state.listing.crop && CROPS.has(state.listing.crop) ? state.listing.crop : '',
    listingQtyText: String(state.listing.qtyText || '10').slice(0, 8),
    listingQuality: state.listing.quality && QUALITIES.has(state.listing.quality) ? state.listing.quality : '',
    listingDistrict: state.listing.district && DISTRICTS.has(state.listing.district) ? state.listing.district : '',
    skipped: (Array.isArray(state.skipped) ? state.skipped : [])
      .filter((x): x is string => typeof x === 'string' && x.length > 0 && x.length <= 128)
      .slice(0, 50),
  };
}

function mapNeedDoc(id: string, d: Record<string, unknown>): CloudNeed {
  return {
    id,
    cloud: true,
    buyerUid: String(d.buyerUid || ''),
    business: String(d.business || ''),
    crop: String(d.crop || ''),
    quantity: Number(d.quantity || 0),
    filledQty: Number(d.filledQty || 0),
    quality: String(d.quality || 'good'),
    price: Number(d.price || 0),
    district: String(d.district || ''),
    date: String(d.date || ''),
    transport: String(d.transport || 'pickup'),
    closed: Boolean(d.closed),
    lastOrderId: String(d.lastOrderId || ''),
    time: toMs(d.createdAt),
  };
}

function mapOrderDoc(id: string, d: Record<string, unknown>): CloudOrder {
  const out: CloudOrder = {
    id,
    cloud: true,
    number: Number(d.number || 1001),
    farmerUid: String(d.farmerUid || ''),
    buyerUid: String(d.buyerUid || ''),
    crop: String(d.crop || ''),
    quantity: Number(d.quantity || 0),
    quality: String(d.quality || 'good'),
    district: String(d.district || ''),
    price: Number(d.price || 0),
    distanceKm: Number(d.distanceKm || 0),
    netMoney: Number(d.netMoney || 0),
    low: Number(d.low || 0),
    high: Number(d.high || 0),
    step: Number(d.step || 0),
    time: Number(d.time || toMs(d.createdAt)),
  };
  if (d.buyerId) out.buyerId = String(d.buyerId);
  if (d.needId) out.needId = String(d.needId);
  if (d.business) out.business = String(d.business);
  if (d.buyerDistrict) out.buyerDistrict = String(d.buyerDistrict);
  if (d.transport) out.transport = String(d.transport);
  return out;
}

function stopListeners(): void {
  unsubscribers.forEach((u) => u());
  unsubscribers = [];
  openNeedsMap.clear();
  myNeedsMap.clear();
  farmerOrdersMap.clear();
  buyerOrdersMap.clear();
}

async function loadUserProfile(user: User): Promise<void> {
  const path = `users/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists()) {
      profileExists = true;
      const d = snap.data() as Record<string, unknown>;
      if (window.FE) {
        const st = window.FE.state;
        if (LANGS.has(String(d.lang))) st.lang = String(d.lang);
        if (MODES.has(String(d.mode))) st.mode = String(d.mode);
        st.listing.crop = d.listingCrop && CROPS.has(String(d.listingCrop)) ? String(d.listingCrop) : null;
        st.listing.qtyText = typeof d.listingQtyText === 'string' ? d.listingQtyText.slice(0, 8) : st.listing.qtyText;
        st.listing.quality = d.listingQuality && QUALITIES.has(String(d.listingQuality)) ? String(d.listingQuality) : null;
        st.listing.district = d.listingDistrict && DISTRICTS.has(String(d.listingDistrict)) ? String(d.listingDistrict) : null;
        st.skipped = Array.isArray(d.skipped)
          ? d.skipped.filter((x): x is string => typeof x === 'string').slice(0, 50)
          : [];
      }
      notify('profile');
    } else {
      profileExists = false;
      if (window.FE) {
        await writeProfileNow(user, window.FE.state);
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

async function writeProfileNow(user: User, state: ProfilePayload): Promise<void> {
  const path = `users/${user.uid}`;
  const clean = sanitizeProfile(state);
  const ref = doc(db, 'users', user.uid);
  try {
    if (!profileExists) {
      await setDoc(ref, {
        ownerId: user.uid,
        displayName: (user.displayName || 'FarmEazy User').slice(0, 80),
        ...clean,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      profileExists = true;
    } else {
      await updateDoc(ref, {
        displayName: (user.displayName || 'FarmEazy User').slice(0, 80),
        ...clean,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

function startListeners(user: User): void {
  stopListeners();
  const uid = user.uid;

  // Live open buyer needs across all users
  const openNeedsQ = query(collection(db, 'needs'), where('closed', '==', false), limit(50));
  unsubscribers.push(
    onSnapshot(
      openNeedsQ,
      (snap) => {
        openNeedsMap.clear();
        snap.docs.forEach((docSnap) => {
          openNeedsMap.set(docSnap.id, mapNeedDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
        });
        notify('needs');
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'needs')
    )
  );

  // Live buyer's own needs (including closed/filled history)
  const myNeedsQ = query(collection(db, 'needs'), where('buyerUid', '==', uid), limit(50));
  unsubscribers.push(
    onSnapshot(
      myNeedsQ,
      (snap) => {
        myNeedsMap.clear();
        snap.docs.forEach((docSnap) => {
          myNeedsMap.set(docSnap.id, mapNeedDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
        });
        notify('needs');
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'needs')
    )
  );

  // Live farmer orders owned by this user
  const farmerOrdersQ = query(collection(db, 'orders'), where('farmerUid', '==', uid), limit(50));
  unsubscribers.push(
    onSnapshot(
      farmerOrdersQ,
      (snap) => {
        farmerOrdersMap.clear();
        snap.docs.forEach((docSnap) => {
          farmerOrdersMap.set(docSnap.id, mapOrderDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
        });
        notify('orders');
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'orders')
    )
  );

  // Live incoming orders against this user's buyer needs
  const buyerOrdersQ = query(collection(db, 'orders'), where('buyerUid', '==', uid), limit(100));
  unsubscribers.push(
    onSnapshot(
      buyerOrdersQ,
      (snap) => {
        buyerOrdersMap.clear();
        snap.docs.forEach((docSnap) => {
          buyerOrdersMap.set(docSnap.id, mapOrderDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
        });
        notify('orders');
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'orders')
    )
  );
}

const cloudApi = {
  isReady: () => authReady,
  isSignedIn: () => Boolean(currentUser),
  getUser: () =>
    currentUser
      ? {
          uid: currentUser.uid,
          displayName: currentUser.displayName || 'FarmEazy User',
          email: currentUser.email || '',
          photoURL: currentUser.photoURL || '',
        }
      : null,

  getAllNeeds: (): CloudNeed[] => mergeNeeds(),
  getMyNeeds: (): CloudNeed[] => {
    if (!currentUser) return [];
    return Array.from(myNeedsMap.values()).sort((a, b) => b.time - a.time);
  },
  getFarmerOrders: (): CloudOrder[] => mergeFarmerOrders(),
  getBuyerOrders: (): CloudOrder[] => mergeBuyerOrders(),

  sendEmailLink: async (rawEmail: string): Promise<void> => {
    const email = String(rawEmail || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('INVALID_EMAIL');
    }
    const redirectUrl = window.location.href.split('#')[0].split('?')[0];
    await sendSignInLinkToEmail(auth, email, {
      url: redirectUrl,
      handleCodeInApp: true,
    });
    try {
      window.localStorage.setItem(EMAIL_KEY, email);
    } catch {
      /* ignore storage errors */
    }
  },

  needsEmailConfirm: (): boolean => {
    return isSignInWithEmailLink(auth, window.location.href);
  },

  completeEmailLink: async (rawEmail?: string): Promise<boolean> => {
    if (!isSignInWithEmailLink(auth, window.location.href)) return false;
    let email = String(rawEmail || '').trim().toLowerCase();
    if (!email) {
      try {
        email = window.localStorage.getItem(EMAIL_KEY) || '';
      } catch {
        email = '';
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('NEED_EMAIL');
    }
    await signInWithEmailLink(auth, email, window.location.href);
    try {
      window.localStorage.removeItem(EMAIL_KEY);
    } catch {
      /* ignore storage errors */
    }
    if (window.history && window.history.replaceState) {
      const cleanUrl = window.location.pathname + window.location.hash;
      window.history.replaceState(null, '', cleanUrl);
    }
    return true;
  },

  signOut: async () => {
    if (saveTimer !== null) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
    }
    stopListeners();
    profileExists = false;
    await signOut(auth);
  },

  scheduleProfileSave: (state: ProfilePayload) => {
    if (!currentUser) return;
    if (saveTimer !== null) window.clearTimeout(saveTimer);
    const snapshot = JSON.parse(JSON.stringify(state)) as ProfilePayload;
    const user = currentUser;
    saveTimer = window.setTimeout(() => {
      saveTimer = null;
      writeProfileNow(user, snapshot).catch((e) => console.error(e));
    }, 1000);
  },

  createNeed: async (data: {
    business: string;
    crop: string;
    quantity: number;
    quality: string;
    price: number;
    district: string;
    date: string;
    transport: string;
  }): Promise<string> => {
    if (!currentUser) throw new Error('Sign in required');
    const id = makeNumericId('n');
    const path = `needs/${id}`;
    try {
      await setDoc(doc(db, 'needs', id), {
        buyerUid: currentUser.uid,
        business: String(data.business).trim().slice(0, 40),
        crop: data.crop,
        quantity: round1(Number(data.quantity)),
        filledQty: 0,
        quality: data.quality,
        price: Math.round(Number(data.price)),
        district: data.district,
        date: data.date,
        transport: TRANSPORTS.has(data.transport) ? data.transport : 'pickup',
        closed: false,
        lastOrderId: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  updateNeed: async (
    id: string,
    data: {
      business: string;
      crop: string;
      quantity: number;
      quality: string;
      price: number;
      district: string;
      date: string;
      transport: string;
    }
  ): Promise<void> => {
    if (!currentUser) throw new Error('Sign in required');
    const path = `needs/${id}`;
    try {
      await updateDoc(doc(db, 'needs', id), {
        business: String(data.business).trim().slice(0, 40),
        crop: data.crop,
        quantity: round1(Number(data.quantity)),
        quality: data.quality,
        price: Math.round(Number(data.price)),
        district: data.district,
        date: data.date,
        transport: TRANSPORTS.has(data.transport) ? data.transport : 'pickup',
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  closeNeed: async (id: string): Promise<void> => {
    if (!currentUser) throw new Error('Sign in required');
    const path = `needs/${id}`;
    try {
      await updateDoc(doc(db, 'needs', id), {
        closed: true,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  createOrder: async (deal: {
    number: number;
    crop: string;
    quantity: number;
    quality: string;
    district: string;
    buyerId?: string;
    needId?: string;
    business?: string;
    buyerDistrict?: string;
    transport?: string;
    price: number;
    distanceKm: number;
    netMoney: number;
    low: number;
    high: number;
  }): Promise<CloudOrder> => {
    if (!currentUser) throw new Error('Sign in required');
    const orderId = makeNumericId('ord');
    const now = Date.now();
    const isCloudNeed = Boolean(deal.needId && !SAMPLE_NEEDS.has(deal.needId));
    const orderRef = doc(db, 'orders', orderId);

    const baseOrder = {
      number: Math.max(1001, Math.round(Number(deal.number))),
      farmerUid: currentUser.uid,
      crop: deal.crop,
      quantity: round1(Number(deal.quantity)),
      quality: deal.quality,
      district: deal.district,
      buyerId: String(deal.buyerId || '').slice(0, 64),
      needId: String(deal.needId || ''),
      price: Number(deal.price),
      distanceKm: Number(deal.distanceKm),
      netMoney: Number(deal.netMoney),
      low: Number(deal.low),
      high: Number(deal.high),
      step: 0,
      time: now,
    };

    if (!isCloudNeed) {
      try {
        await setDoc(orderRef, {
          ...baseOrder,
          buyerUid: '',
          business: '',
          buyerDistrict: '',
          transport: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return mapOrderDoc(orderId, { ...baseOrder, buyerUid: '', createdAt: { toMillis: () => now } });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `orders/${orderId}`);
      }
    }

    const needId = deal.needId as string;
    const needRef = doc(db, 'needs', needId);
    try {
      const created = await runTransaction(db, async (tx) => {
        const needSnap = await tx.get(needRef);
        if (!needSnap.exists()) throw new Error('NEED_GONE');
        const need = needSnap.data() as Record<string, unknown>;
        if (need.closed === true) throw new Error('NEED_CLOSED');
        const total = Number(need.quantity || 0);
        const already = Number(need.filledQty || 0);
        const qty = round1(Number(deal.quantity));
        const nextFilled = round1(already + qty);
        if (nextFilled > total) throw new Error('NEED_FULL');

        const buyerUid = String(need.buyerUid || '');
        const business = String(need.business || '');
        const buyerDistrict = String(need.district || '');
        const transport = String(need.transport || 'pickup');
        const price = Number(need.price || deal.price);

        tx.update(needRef, {
          filledQty: nextFilled,
          lastOrderId: orderId,
          updatedAt: serverTimestamp(),
        });

        tx.set(orderRef, {
          ...baseOrder,
          buyerUid,
          business,
          buyerDistrict,
          transport,
          price,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        return mapOrderDoc(orderId, {
          ...baseOrder,
          buyerUid,
          business,
          buyerDistrict,
          transport,
          price,
          createdAt: { toMillis: () => now },
        });
      });
      return created;
    } catch (error) {
      if (error instanceof Error && ['NEED_GONE', 'NEED_CLOSED', 'NEED_FULL'].includes(error.message)) {
        throw error;
      }
      handleFirestoreError(error, OperationType.WRITE, `needs/${needId}`);
    }
  },

  advanceOrder: async (orderId: string, nextStep: number): Promise<void> => {
    if (!currentUser) throw new Error('Sign in required');
    const path = `orders/${orderId}`;
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        step: Math.min(4, Math.max(1, Math.round(nextStep))),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },
};

window.FECloud = cloudApi;

// Automatically finish passwordless sign-in if the user opened an email magic link.
if (typeof window !== 'undefined' && isSignInWithEmailLink(auth, window.location.href)) {
  cloudApi.completeEmailLink().catch((err) => {
    if (err instanceof Error && err.message === 'NEED_EMAIL') {
      notify('email-link-pending');
    } else {
      console.error('Email link sign-in failed:', err);
      notify('email-link-error');
    }
  });
}

onAuthStateChanged(auth, async (user) => {
  currentUser = user;
  authReady = true;
  if (user) {
    startListeners(user);
    await loadUserProfile(user);
  } else {
    stopListeners();
    profileExists = false;
  }
  notify('auth');
});
