// lib/crypto.ts  (server only)
import crypto from "crypto";

const KEY = Buffer.from(process.env.PHONE_ENC_KEY!, "hex"); // 32 bytes = 64 hex chars
const HMAC_KEY = Buffer.from(process.env.PHONE_HMAC_KEY!, "hex");

export function encrypt(plain: string) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", KEY, iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, enc]).toString("base64");
}

export function decrypt(payload: string) {
  const buf = Buffer.from(payload, "base64");
  const iv = buf.subarray(0, 12);
  const tag = buf.subarray(12, 28);
  const data = buf.subarray(28);
  const decipher = crypto.createDecipheriv("aes-256-gcm", KEY, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
}

// Deterministic hash so you can look up a report by phone without decrypting everything
export function phoneHash(phone: string) {
  return crypto.createHmac("sha256", HMAC_KEY).update(phone).digest("hex");
}