import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from './api.js';
import { INITIAL_NOTIFICATIONS, INITIAL_ACTIVITIES } from './data.js';

export { INITIAL_NOTIFICATIONS, INITIAL_ACTIVITIES };


const INITIAL_SKUS = new Set([
  'PROD-ELE-001',
  'PROD-FAS-002',
  'PROD-ACC-003',
  'PROD-HOM-004',
  'PROD-BEA-005',
  'PROD-ELE-006',
  'PROD-ACC-007',
  'PROD-FAS-008',
]);

export function normalizeEmail(email) {
  if (!email) return 'admin@emart.com';
  let cleaned = String(email).trim().toLowerCase();
  if (!cleaned.includes('@')) {
    cleaned = `${cleaned}@emart.com`;
  }
  return cleaned;
}

export function getAccountStorageKey(email) {
  const norm = normalizeEmail(email);
  return `ecom_account_${norm}`;
}

export function getAccountData(email) {
  if (!email) return null;
  const key = getAccountStorageKey(email);
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return null;
    }
  }
  return null;
}

export function saveAccountData(email, accountData) {
  if (!email || !accountData) return;
  const key = getAccountStorageKey(email);
  localStorage.setItem(key, JSON.stringify(accountData));
}
