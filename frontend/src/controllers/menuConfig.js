import {
  Home,
  Ticket,
  ClipboardList,
  Settings,
  Users,
  BarChart3,
  FileText
} from 'lucide-react';

// Role constants
export const ROLES = {
  USER: 'user',
  SYSTEM_ADMIN: 'sa',
  ADMIN: 'admin'
};

// Menu configuration with role-based access
export const menuConfig = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: Home,
    path: '/dashboard',
    roles: [ROLES.USER, ROLES.SYSTEM_ADMIN, ROLES.ADMIN], // Semua role bisa akses
    order: 1
  },
  {
    id: 'create-ticket',
    title: 'Buat Tiket',
    icon: Ticket,
    path: '/ticket/create',
    roles: [ROLES.USER, ROLES.SYSTEM_ADMIN], // User dan SA bisa buat ticket
    order: 2
  },
  {
    id: 'my-tickets',
    title: 'Tiket Saya',
    icon: ClipboardList,
    path: '/ticket/my-tickets',
    roles: [ROLES.USER, ROLES.SYSTEM_ADMIN, ROLES.ADMIN],
    order: 3
  },
  {
    id: 'all-tickets',
    title: 'Semua Tiket',
    icon: FileText,
    path: '/ticket/all-tickets',
    roles: [ROLES.SYSTEM_ADMIN, ROLES.ADMIN], // Hanya admin yang bisa lihat semua ticket
    order: 4
  },
  {
    id: 'reports',
    title: 'Laporan',
    icon: BarChart3,
    path: '/reports',
    roles: [ROLES.SYSTEM_ADMIN, ROLES.ADMIN], // Hanya admin yang bisa lihat laporan
    order: 5
  },
  {
    id: 'user-management',
    title: 'User Management',
    icon: Users,
    path: '/users',
    roles: [ROLES.SYSTEM_ADMIN], // Hanya SA yang bisa manage users
    order: 6,
    badge: null
  },
  {
    id: 'settings',
    title: 'Pengaturan',
    icon: Settings,
    path: '/settings',
    roles: [ROLES.USER, ROLES.SYSTEM_ADMIN, ROLES.ADMIN],
    order: 7
  }
];

/**
 * Filter menu items based on user role
 * @param {string} userRole - Current user's role
 * @returns {Array} Filtered menu items
 */
export const getMenuByRole = (userRole) => {
  if (!userRole) return [];
  
  return menuConfig
    .filter(item => item.roles.includes(userRole))
    .sort((a, b) => a.order - b.order);
};

/**
 * Check if user has access to specific menu
 * @param {string} menuId - Menu item ID
 * @param {string} userRole - Current user's role
 * @returns {boolean}
 */
export const hasMenuAccess = (menuId, userRole) => {
  const menu = menuConfig.find(item => item.id === menuId);
  if (!menu) return false;
  return menu.roles.includes(userRole);
};

/**
 * Check if user has access to specific route
 * @param {string} path - Route path
 * @param {string} userRole - Current user's role
 * @returns {boolean}
 */
export const hasRouteAccess = (path, userRole) => {
  const menu = menuConfig.find(item => item.path === path);
  if (!menu) return true; // Allow access to routes not in menu config
  return menu.roles.includes(userRole);
};