import type { Role } from "../context/AppContext";

export function routeForRole(role: Role): string {
  return role === "Administrador" ? "/administrar" : role === "Vendedor" ? "/vendedor" : "/";
}
