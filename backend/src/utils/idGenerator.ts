export const generateId = (prefix: string, lastId?: string): string => {
  if (!lastId) {
    return `${prefix}_001`;
  }
  const parts = lastId.split('_');
  const num = parseInt(parts[1], 10);
  const nextNum = (num + 1).toString().padStart(3, '0');
  return `${prefix}_${nextNum}`;
};
