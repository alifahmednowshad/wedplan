export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePassword(p: string): string {
  if (p.length < 6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(p)) return "Password must include an uppercase letter.";
  if (!/[a-z]/.test(p)) return "Password must include a lowercase letter.";
  return "";
}
