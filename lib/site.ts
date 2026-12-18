'use client';

export const COLOR_OPTIONS = [
  { id: 'purple', label: 'Purple', hex: '#592eff' },
  { id: 'charcoal', label: 'Charcoal', hex: '#000100' },
  { id: 'orange', label: 'Orange', hex: '#ff4d00' },
  { id: 'red', label: 'Red', hex: '#e9281f' },
] as const;

export const FONT_OPTIONS = [
  { id: 'geist', label: 'Geist', css: 'var(--font-geist-sans), Geist, sans-serif' },
  { id: 'figtree', label: 'Figtree', css: 'var(--font-figtree), Figtree, sans-serif' },
  { id: 'dm-sans', label: 'DM Sans', css: 'var(--font-dm-sans), "DM Sans", sans-serif' },
  { id: 'urbanist', label: 'Urbanist', css: 'var(--font-urbanist), Urbanist, sans-serif' },
] as const;

export type ColorId = (typeof COLOR_OPTIONS)[number]['id'];
export type FontId = (typeof FONT_OPTIONS)[number]['id'];

const KEY = 'creators.site';

export function writeSite(site: { color: ColorId; font: FontId }) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(site));
  } catch {
    /* ignore */
  }
}