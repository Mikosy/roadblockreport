export function normalizePhone(phone: string): string {
  return phone.replace(/\s+/g, '').replace(/^\+234/, '0');
}

export function generateReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'RB-';
  for (let i = 0; i < 8; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
  return code;
}