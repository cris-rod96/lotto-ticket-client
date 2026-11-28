import {
  LuArrowLeftRight,
  LuBinary,
  LuDatabaseBackup,
  LuDice5,
  LuLibrary,
  LuSettings,
  LuShieldCheck,
  LuStore,
  LuTicket,
  LuTrendingUp,
  LuTrophy,
  LuUsers,
  LuWallet,
} from "react-icons/lu";

const obtenerEsAdminGeneral = () => {
  try {
    const raw = localStorage.getItem("auth-storage");
    if (!raw) return true;
    const parsed = JSON.parse(raw);
    const usuario = parsed?.state?.user;
    const rolNombre = usuario?.Role?.nombre || usuario?.Rol?.nombre || "";
    const esAdmin = rolNombre === "ADMINISTRADOR";
    const puntoVentaId = usuario?.PuntoVentaId ?? null;
    return esAdmin && !puntoVentaId;
  } catch {
    return true;
  }
};

const esAdminGeneral = obtenerEsAdminGeneral();

export const ADMIN_DASHBOARD_ITEMS = [
  {
    label: "Gestión de Tickets",
    path: "/tickets",
    icon: LuTicket,
    desc: "Monitoreo de ventas globales",
  },
  {
    label: "Gestión de Sorteos",
    path: "/sorteos",
    icon: LuDice5,
    desc: "Configurar sorteos y premios",
    soloAdminGeneral: false,
  },
  {
    label: "Resultados",
    path: "/resultados",
    icon: LuTrophy,
    desc: "Historial de ganadores",
    soloAdminGeneral: false,
  },
  {
    label: "Cifras",
    path: "/cifras",
    icon: LuBinary,
    desc: "Control de números bloqueados",
    soloAdminGeneral: false,
  },
  {
    label: "Auditoría de Cajas",
    path: "/cajas",
    icon: LuWallet,
    desc: "Flujo de caja de terminales",
    soloAdminGeneral: false,
  },

  {
    label: "Catálogo",
    path: "/catalogo",
    icon: LuLibrary,
    desc: "Configuración de juegos",
    soloAdminGeneral: false,
  },
  {
    label: "Puntos de Venta",
    path: "/puntos-venta",
    icon: LuStore,
    desc: "Gestión de terminales",
    soloAdminGeneral: true,
  },
  {
    label: esAdminGeneral ? "Reportes Globales" : "Reporte del Punto de Venta",
    path: "/reportes",
    icon: LuTrendingUp,
    desc: esAdminGeneral
      ? "Analítica de rendimiento de toda la red"
      : "Rendimiento y movimientos de tu punto de venta",
    soloAdminGeneral: false, // Permitido para ambos, pero acotado por alcance
  },
  // NUEVA SECCIÓN: Respaldos de seguridad
  {
    label: "Respaldos",
    path: "/respaldos",
    icon: LuDatabaseBackup,
    desc: "Copias de seguridad en Cloudinary",
    soloAdminGeneral: true,
  },
  {
    label: "Usuarios",
    path: "/usuarios",
    icon: LuUsers,
    desc: "Gestión de personal",
    soloAdminGeneral: false,
  },
  {
    label: "Roles",
    path: "/roles",
    icon: LuShieldCheck,
    desc: "Seguridad y permisos",
    soloAdminGeneral: false,
  },
  {
    label: "Configuración",
    path: "/configuracion",
    icon: LuSettings,
    desc: "Ajustes de plataforma",
    soloAdminGeneral: false,
  },
];

export const VENDEDOR_DASHBOARD_ITEMS = [
  {
    label: "Vender Ticket",
    path: "/tickets", // Tu AppRouter cargará TicketsVendedor
    icon: LuTicket,
    desc: "Emitir nueva apuesta",
  },
  {
    label: "Mis Sorteos",
    path: "/mis-sorteos",
    icon: LuDice5,
    desc: "Ver sorteos activos hoy",
  },
  {
    label: "Mi Caja",
    path: "/mi-caja",
    icon: LuWallet,
    desc: "Balance y cierre de turno",
  },
  {
    label: "Movimientos",
    path: "/movimientos",
    icon: LuArrowLeftRight,
    desc: "Mis ventas recientes",
  },
  {
    label: "Resultados",
    path: "/resultados",
    icon: LuTrophy,
    desc: "Consultar números ganadores",
  },
];
