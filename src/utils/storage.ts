export const STORAGE_KEYS = {
  CART: "carrito",
  SESSION: "clinica-nutridifs-session",
} as const;

export function loadObject<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

export function save(key: string, data: unknown) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function remove(key: string) {
  localStorage.removeItem(key);
}
