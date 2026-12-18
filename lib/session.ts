'use client';
// Tiny client-side store for the multi-step auth flow (survives route changes + refresh).
const KEY = 'creators.auth';
export type AuthState = { email?: string; phone?: string; existing?: boolean };

export function readAuth(): AuthState {
  try { return JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch { return {}; }
}
export function writeAuth(patch: AuthState) {
  try { sessionStorage.setItem(KEY, JSON.stringify({ ...readAuth(), ...patch })); } catch { /* ignore */ }
}
