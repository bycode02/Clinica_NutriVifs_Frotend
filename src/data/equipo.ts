export type MiembroEquipo = {
  id?: string;
  name: string;
  email: string;
  role: string;
  status: "Activo" | "Inactivo";
};

// Equipo que se muestra en Inicio (contenido fijo del sitio).
export const EQUIPO_INICIAL: MiembroEquipo[] = [
  {
    id: "USR002",
    name: "Francisco Arce",
    email: "francisco@gmail.com",
    role: "Administrador",
    status: "Activo",
  },
  {
    id: "USR003",
    name: "Bayron Mena",
    email: "bayron@gmail.com",
    role: "Asistente",
    status: "Activo",
  },
];
