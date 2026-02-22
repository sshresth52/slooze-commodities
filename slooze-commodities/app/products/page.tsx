'use client';

import AuthGuard from '@/components/AuthGuard';
import ProductTable from './components/ProductTable';

export default function ProductsPage() {
  return (
    <AuthGuard allowedRoles={['MANAGER', 'STORE_KEEPER']}>
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Products
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your commodity inventory
          </p>
        </div>
        <ProductTable />
      </div>
    </AuthGuard>
  );
}