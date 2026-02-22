'use client';

import { useState, useEffect } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_PRODUCT, UPDATE_PRODUCT } from '@/lib/graphql/mutations';
import { Product, ProductInput } from '@/lib/types';
import { X } from 'lucide-react';

interface ProductFormProps {
  product?: Product | null;
  onClose: () => void;
}

export default function ProductForm({ product, onClose }: ProductFormProps) {
  const [formData, setFormData] = useState<ProductInput>({
    name: '',
    category: '',
    unit: '',
    price: 0,
    stock: 0,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [addProduct, { loading: adding }] = useMutation(ADD_PRODUCT);
  const [updateProduct, { loading: updating }] = useMutation(UPDATE_PRODUCT);

  const loading = adding || updating;

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        unit: product.unit,
        price: product.price,
        stock: product.stock,
      });
    }
  }, [product]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }
    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }
    if (!formData.unit.trim()) {
      newErrors.unit = 'Unit is required';
    }
    if (formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }
    if (formData.stock < 0) {
      newErrors.stock = 'Stock cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      if (product) {
        await updateProduct({
          variables: {
            id: product.id,
            input: formData,
          },
        });
      } else {
        await addProduct({
          variables: {
            input: formData,
          },
        });
      }
      onClose();
    } catch (error) {
      console.error('Error saving product:', error);
      setErrors({ submit: 'Failed to save product. Please try again.' });
    }
  };

  const handleChange = (field: keyof ProductInput, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="card max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {product ? 'Edit Product' : 'Add Product'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.submit && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
              {errors.submit}
            </div>
          )}

          <div>
            <label htmlFor="name" className="label">
              Product Name *
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="input"
              placeholder="e.g., Rice"
            />
            {errors.name && (
              <p className="text-red-600 dark:text-red-400 text-xs mt-1">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="category" className="label">
              Category *
            </label>
            <input
              id="category"
              type="text"
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="input"
              placeholder="e.g., Grains"
            />
            {errors.category && (
              <p className="text-red-600 dark:text-red-400 text-xs mt-1">
                {errors.category}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="unit" className="label">
              Unit *
            </label>
            <input
              id="unit"
              type="text"
              value={formData.unit}
              onChange={(e) => handleChange('unit', e.target.value)}
              className="input"
              placeholder="e.g., kg"
            />
            {errors.unit && (
              <p className="text-red-600 dark:text-red-400 text-xs mt-1">
                {errors.unit}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="price" className="label">
                Price (₹) *
              </label>
              <input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => handleChange('price', parseFloat(e.target.value) || 0)}
                className="input"
                placeholder="0.00"
              />
              {errors.price && (
                <p className="text-red-600 dark:text-red-400 text-xs mt-1">
                  {errors.price}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="stock" className="label">
                Stock *
              </label>
              <input
                id="stock"
                type="number"
                value={formData.stock}
                onChange={(e) => handleChange('stock', parseInt(e.target.value) || 0)}
                className="input"
                placeholder="0"
              />
              {errors.stock && (
                <p className="text-red-600 dark:text-red-400 text-xs mt-1">
                  {errors.stock}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : product ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}