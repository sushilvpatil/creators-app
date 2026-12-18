export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const isValidEmail = (v: string) => EMAIL_RE.test(v.trim());
export const digitsOnly = (v: string) => v.replace(/\D/g, '');
export const isValidPhone = (v: string) => { const d = digitsOnly(v); return d.length >= 7 && d.length <= 15; };
export const isStrongPassword = (v: string) =>
  v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) && /[^A-Za-z0-9]/.test(v);

export const isValidUsername = (v: string) => /^[a-z0-9._]{3,30}$/i.test(v);