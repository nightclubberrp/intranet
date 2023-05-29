export interface AppRoute {
  path: string;
  title: string;
  icon?: string;
  items?: {
    icon?: string;
    link: string;
    name: string;
  }[];
}

export const routes: AppRoute[] = [{
  path: "/admin/home",
  title: "Inicio",
  icon: "ni ni-world text-primary"
}, {
  path: "/admin/hub",
  title: "Hub",
  icon: "ni ni-ungroup text-red",
  items: [{
    icon: "fas fa-search",
    link: "/admin/hub/search",
    name: "Buscador"
  }, {
    icon: "fas fa-users",
    link: "/admin/hub/users",
    name: "Lista de usuarios"
  }, {
    icon: "fas fa-ban",
    link: "/admin/hub/bans",
    name: "Lista de baneos"
  }, {
    icon: "fas fa-user-ninja",
    link: "/admin/hub/mafias",
    name: "Lista de mafias"
  }, {
    icon: "fas fa-user-shield",
    link: "/admin/hub/factions",
    name: "Lista de facciones"
  }, {
    icon: "ni ni-tv-2",
    link: "/admin/hub/server/1",
    name: "Servidor #1"
  }, {
    icon: "fas fa-info",
    link: "/admin/hub/info",
    name: "Información"
  }]
}, {
  path: "/admin/docs",
  title: "Documentos",
  icon: "ni ni-single-copy-04 text-red",
  items: [{
    link: "/admin/docs/elements",
    name: "Elements"
  }, {
    link: "/admin/docs/components",
    name: "Components"
  }, {
    link: "/admin/docs/validation",
    name: "Validation"
  }]
}, {
  path: "/admin/config",
  title: "Configuración",
  icon: "ni ni-settings text-red",
  items: [{
    link: "/admin/config/accounts",
    name: "Administrar cuentas"
  }, {
    link: "/admin/config/audit-log",
    name: "Registro de auditoría"
  }]
}];