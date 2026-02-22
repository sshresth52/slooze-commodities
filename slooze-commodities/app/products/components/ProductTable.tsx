'use client';

import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_PRODUCTS } from '@/lib/graphql/queries';
import { Product } from '@/lib/types';
import { Search, Plus, ArrowUpDown, AlertCircle, Package } from 'lucide-react';
import ProductForm from './ProductForm';

export default function ProductTable() {
    const { data, loading, error, refetch } = useQuery(GET_PRODUCTS);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [sortBy, setSortBy] = useState<'name' | 'stock'>('name');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    if (loading) {
        return (
            <div className="card p-6">
                <div className="animate-pulse space-y-4">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="card p-6 text-center text-red-600 dark:text-red-400">
                <AlertCircle className="w-12 h-12 mx-auto mb-4" />
                <p>Error loading products: {error.message}</p>
            </div>
        );
    }

    const products: Product[] = data?.products || [];

    // Get unique categories
    const categories = Array.from(new Set(products.map((p) => p.category)));

    // Filter and sort products
    let filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());
        const matchesCategory =
            !categoryFilter || product.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    filteredProducts.sort((a, b) => {
        const aVal = sortBy === 'name' ? a.name : a.stock;
        const bVal = sortBy === 'name' ? b.name : b.stock;

        if (typeof aVal === 'string' && typeof bVal === 'string') {
            return sortOrder === 'asc'
                ? aVal.localeCompare(bVal)
                : bVal.localeCompare(aVal);
        }

        return sortOrder === 'asc'
            ? (aVal as number) - (bVal as number)
            : (bVal as number) - (aVal as number);
    });

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setShowForm(true);
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditingProduct(null);
        refetch();
    };

    const toggleSort = (field: 'name' | 'stock') => {
        if (sortBy === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortOrder('asc');
        }
    };

    return (
        <>
            <div className="card p-6">
                {/* Header with Search and Filters */}
                <div className="flex flex-col lg:flex-row gap-4 mb-6">
                    {/* Search Bar */}
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Search products by name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-800 outline-none transition-all duration-300"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            >
                                ✕
                            </button>
                        )}
                    </div>

                    {/* Category Filter */}
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:border-blue-500 outline-none transition-all duration-300 lg:w-56"
                    >
                        <option value="">All Categories</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>

                    {/* Add Product Button */}
                    <button
                        onClick={() => setShowForm(true)}
                        className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap px-6 py-3"
                    >
                        <Plus className="w-5 h-5" />
                        Add Product
                    </button>
                </div>

                {/* Results Info */}
                <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                        Showing <span className="font-semibold text-gray-900 dark:text-white">{filteredProducts.length}</span> of{' '}
                        <span className="font-semibold text-gray-900 dark:text-white">{products.length}</span> products
                        {searchTerm && (
                            <span className="ml-2">
                                matching "<span className="font-semibold text-blue-600 dark:text-blue-400">{searchTerm}</span>"
                            </span>
                        )}
                    </p>
                </div>

                {/* Table */}
                {filteredProducts.length === 0 ? (
                    <div className="text-center py-16 text-gray-500 dark:text-gray-400">
                        <Package className="w-20 h-20 mx-auto mb-4 opacity-30" />
                        <p className="text-lg font-semibold mb-2">No products found</p>
                        <p className="text-sm">
                            {searchTerm || categoryFilter
                                ? 'Try adjusting your search or filters'
                                : 'Click "Add Product" to get started'}
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto -mx-6 px-6">
                        <table className="w-full min-w-[800px]">
                            <thead>
                                <tr className="border-b-2 border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50">
                                    <th className="text-left py-4 px-4">
                                        <button
                                            onClick={() => toggleSort('name')}
                                            className="flex items-center gap-2 font-bold text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                        >
                                            Name
                                            <ArrowUpDown className="w-4 h-4" />
                                        </button>
                                    </th>
                                    <th className="text-left py-4 px-4 font-bold text-gray-700 dark:text-gray-200">
                                        Category
                                    </th>
                                    <th className="text-left py-4 px-4 font-bold text-gray-700 dark:text-gray-200">
                                        Unit
                                    </th>
                                    <th className="text-right py-4 px-4 font-bold text-gray-700 dark:text-gray-200">
                                        Price
                                    </th>
                                    <th className="text-right py-4 px-4">
                                        <button
                                            onClick={() => toggleSort('stock')}
                                            className="flex items-center gap-2 ml-auto font-bold text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                        >
                                            Stock
                                            <ArrowUpDown className="w-4 h-4" />
                                        </button>
                                    </th>
                                    <th className="text-left py-4 px-4 font-bold text-gray-700 dark:text-gray-200">
                                        Updated
                                    </th>
                                    <th className="text-right py-4 px-4 font-bold text-gray-700 dark:text-gray-200">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredProducts.map((product) => (
                                    <tr
                                        key={product.id}
                                        className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200"
                                    >
                                        <td className="py-4 px-4 font-semibold text-gray-900 dark:text-gray-100">
                                            {product.name}
                                        </td>
                                        <td className="py-4 px-4">
                                            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-full text-xs font-medium">
                                                {product.category}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300">
                                            {product.unit}
                                        </td>
                                        <td className="py-4 px-4 text-right font-semibold text-gray-900 dark:text-gray-100">
                                            ₹{product.price.toFixed(2)}
                                        </td>
                                        <td className="py-4 px-4 text-right">
                                            <span
                                                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${product.stock < 10
                                                    ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-md'
                                                    : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md'
                                                    }`}
                                            >
                                                {product.stock}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-gray-600 dark:text-gray-300 text-sm">
                                            {new Date(product.updatedAt).toLocaleDateString()}
                                        </td>
                                        <td className="py-4 px-4 text-right">
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="px-4 py-2 text-sm font-semibold text-blue-600 hover:text-white bg-blue-50 hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 dark:bg-blue-900/30 dark:text-blue-300 dark:hover:text-white rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
                                            >
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Product Form Modal */}
            {showForm && (
                <ProductForm
                    product={editingProduct}
                    onClose={handleCloseForm}
                />
            )}
        </>
    );
}