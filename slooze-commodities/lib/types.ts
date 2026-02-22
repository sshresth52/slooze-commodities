// lib/types.ts

export type UserRole = 'MANAGER' | 'STORE_KEEPER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthUser extends User {
  token: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  unit: string;
  price: number;
  stock: number;
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  category: string;
  unit: string;
  price: number;
  stock: number;
}

export interface DashboardStats {
  totalProducts: number;
  lowStockCount: number;
  totalCategories: number;
  lastUpdated: string;
}