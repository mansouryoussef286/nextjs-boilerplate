import {
  Home,
  LucideProps,
  Monitor, // Related to PWA/Mobile App
  LayoutDashboard, // Related to Dashboard
  GraduationCap, // Related to Courses
  Shield, // Related to Admin/Security
  Layers // General icon for 'Others' grouping
} from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";

export type SubItem = { label: string; path: string; };
export type MenuItem = {
  id: string;
  title: string;
  path: string;
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
  items?: SubItem[];
};

export const sidebarMenu: MenuItem[] = [
  {
    id: "home",
    title: "Home",
    path: "/home",
    icon: Home,
    items: [],
  },
  {
    id: "pwa",
    title: "PWA",
    path: "/pwa",
    icon: Monitor,
    items: [],
  },
  {
    id: "dashboard",
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    items: [],
  },
  {
    id: "courses",
    title: "Courses",
    path: "/courses",
    icon: GraduationCap,
    items: [],
  },
  {
    id: "admin",
    title: "Admin",
    path: "/admin",
    icon: Shield,
    items: [{ label: "Users", path: "/admin/users" }],
  },
  {
    id: "others",
    title: "Others",
    path: "/others",
    icon: Layers,
    items: [
      // { label: "Vehicles", path: "/others/vehicles" },
      { label: "Trips", path: "/others/trips" },
      // { label: "Maintenance", path: "/others/maintenance" },
    ],
  },
  // {
  //   id: "finance",
  //   title: "Finance",
  //   items: [
  //     { label: "Accounts", path: "/finance/accounts" },
  //     { label: "Assets", path: "/finance/assets" },
  //   ],
  // },
  // {
  //   id: "hr",
  //   title: "HR",
  //   items: [
  //     { label: "Employees", path: "/hr/employees" },
  //     { label: "Payroll", path: "/hr/payroll" },
  //     { label: "Shifts", path: "/hr/shifts" },
  //   ],
  // },
];
