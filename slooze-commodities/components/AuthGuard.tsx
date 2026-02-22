'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export default function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const { user, role, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoading) return;

    // Public routes that don't need authentication
    const publicRoutes = ['/login'];
    if (publicRoutes.includes(pathname)) {
      // If already logged in, redirect to products
      if (user) {
        router.push('/products');
      }
      return;
    }

    // Check authentication
    if (!user) {
      router.push('/login');
      return;
    }

    // Check role-based access
    if (allowedRoles && allowedRoles.length > 0) {
      if (!role || !allowedRoles.includes(role)) {
        // Redirect to products if unauthorized for this route
        router.push('/products');
        return;
      }
    }
  }, [user, role, isLoading, pathname, router, allowedRoles]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // Don't render protected content until auth is verified
  const publicRoutes = ['/login'];
  if (!publicRoutes.includes(pathname) && !user) {
    return null;
  }

  return <>{children}</>;
}