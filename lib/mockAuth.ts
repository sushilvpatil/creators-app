// Frontend-only mock of the backend. Swap these for real API calls later.
// Design dev-note: "check if this person already has an account".
const REGISTERED = ['aanya@example.com', '+919876543210'];

/** Demo OTP — any other 6-digit code shows the "incorrect code" error state. */
export const DEMO_OTP = '123456';

const wait = (ms = 400) => new Promise((r) => setTimeout(r, ms));

const normalize = (v: string) =>
  v.includes('@') ? v.trim().toLowerCase() : '+' + v.replace(/\D/g, '');

export async function accountExists(identifier: string): Promise<boolean> {
  await wait();
  return REGISTERED.includes(normalize(identifier));
}

export async function verifyOtp(code: string): Promise<boolean> {
  await wait();
  return code === DEMO_OTP;
}

const TAKEN_USERNAMES = ['aanya', 'admin', 'creators', 'creator', 'support'];

export async function usernameTaken(username: string): Promise<boolean> {
  await wait();
  return TAKEN_USERNAMES.includes(username.trim().toLowerCase());
}

export async function sendResetLink(email: string): Promise<void> {
  await wait();
  void email; // a real backend would email a reset link here
}

const failedOnce = new Set<string>();

/** Fails when offline, or on the first attempt for a file whose name contains "fail" (e.g. fail.png). */
export async function uploadPhoto(dataUrl: string, fileName = ''): Promise<boolean> {
  void dataUrl;
  await wait(700);
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  if (/fail/i.test(fileName) && !failedOnce.has(fileName)) {
    failedOnce.add(fileName);
    return false;
  }
  return true;
}