'use client';
const KEY = 'creators.profile';

export type Profile = { firstName: string; lastName: string; username: string; avatar?: string };

export function readProfile(): Partial<Profile> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}

export function writeProfile(profile: Profile) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(profile));
  } catch {
    /* storage full or blocked — ignore */
  }
}