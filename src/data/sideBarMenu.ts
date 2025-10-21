export const sidebarMenu = [
  {
    id: "home",
    title: "Home",
    value: "home",
    path: "/home",
    items: [],
  },
  {
    id: "pwa",
    title: "PWA",
    value: "pwa",
    path: "/pwa",
    items: [],
  },
  {
    id: "dashboard",
    title: "Dashboard",
    value: "dashboard",
    path: "/dashboard",
    items: [],
  },
  {
    id: "courses",
    title: "Courses",
    value: "courses",
    path: "/courses",
    items: [],
  },
  {
    id: "admin",
    title: "Admin",
    value: "admin",
    path: "/admin",
    items: [{ label: "Users", path: "/admin/users" }],
  },
  {
    id: "fleet",
    title: "Fleet Management",
    value: "fleet",
    items: [
      { label: "Vehicles", path: "/fleet/vehicles" },
      { label: "Trips", path: "/fleet/trips" },
      { label: "Maintenance", path: "/fleet/maintenance" },
    ],
  },
  {
    id: "finance",
    title: "Finance",
    value: "finance",
    items: [
      { label: "Accounts", path: "/finance/accounts" },
      { label: "Assets", path: "/finance/assets" },
    ],
  },
  {
    id: "hr",
    title: "HR",
    value: "hr",
    items: [
      { label: "Employees", path: "/hr/employees" },
      { label: "Payroll", path: "/hr/payroll" },
      { label: "Shifts", path: "/hr/shifts" },
    ],
  },
];
