// Creates random license keys like GS-ABCDE-FGH23-JKLMN (crypto.randomBytes; letters that look alike, like O/0, are left out)
import crypto from 'node:crypto';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateLicenseKey() {
  const chars = Array.from(crypto.randomBytes(15), (b) => ALPHABET[b % ALPHABET.length]).join('');
  return `GS-${chars.slice(0, 5)}-${chars.slice(5, 10)}-${chars.slice(10, 15)}`;
}
