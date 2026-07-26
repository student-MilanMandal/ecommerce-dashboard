import { INITIAL_NOTIFICATIONS, INITIAL_ACTIVITIES } from './data.js';

export { INITIAL_NOTIFICATIONS, INITIAL_ACTIVITIES };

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
