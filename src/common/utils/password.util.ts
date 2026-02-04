import * as crypto from 'crypto';
import * as otpGenerator from 'otp-generator';

const DEFAULT_SALT = '968d8b95-72cd-4470-b13e-1017138d32cf';

export function getSalt(): string {
  return process.env.TOKEN_SALT || DEFAULT_SALT;
}

export function hashPassword(password: string): string {
  const salt = getSalt();
  return crypto
    .pbkdf2Sync(password, salt, 1000, 64, 'sha512')
    .toString('hex');
}

export function validPassword(
  password: string,
  savedPassword: string,
): boolean {
  const salt = getSalt();
  const hash = crypto
    .pbkdf2Sync(password, salt, 1000, 64, 'sha512')
    .toString('hex');
  return savedPassword === hash;
}

export function generatePassword(
  length = 20,
  wishlist = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz~!@-#$',
): string {
  return Array.from(crypto.randomFillSync(new Uint32Array(length)))
    .map((x) => wishlist[x % wishlist.length])
    .join('');
}

export function generateOTP(): string {
  return (otpGenerator as any)
    .generate(6, { digits: true, specialChars: false })
    .toUpperCase();
}
