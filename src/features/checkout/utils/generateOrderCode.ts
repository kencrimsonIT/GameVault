export function generateOrderCode() {
  return `GV-${Math.floor(100000 + Math.random() * 900000)}`;
}
