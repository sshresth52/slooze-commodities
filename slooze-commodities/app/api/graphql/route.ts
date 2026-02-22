
import { NextRequest, NextResponse } from 'next/server';

// Mock data storage
let products = [
  {
    id: '1',
    name: 'Rice',
    category: 'Grains',
    unit: 'kg',
    price: 45.5,
    stock: 120,
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Wheat Flour',
    category: 'Grains',
    unit: 'kg',
    price: 38.0,
    stock: 8,
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Sugar',
    category: 'Sweeteners',
    unit: 'kg',
    price: 42.0,
    stock: 95,
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Cooking Oil',
    category: 'Oils',
    unit: 'liter',
    price: 125.0,
    stock: 5,
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Salt',
    category: 'Spices',
    unit: 'kg',
    price: 18.0,
    stock: 200,
    updatedAt: new Date().toISOString(),
  },
];

// Mock users
const users = [
  {
    id: '1',
    email: 'manager@slooze.dev',
    password: 'Password123',
    name: 'John Manager',
    role: 'MANAGER',
  },
  {
    id: '2',
    email: 'keeper@slooze.dev',
    password: 'Password123',
    name: 'Sarah Keeper',
    role: 'STORE_KEEPER',
  },
];

// Helper to verify token
function verifyToken(authHeader: string | null): any {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  
  const token = authHeader.substring(7);
  // Simple token format: userId-role
  const [userId, role] = token.split('-');
  
  const user = users.find(u => u.id === userId);
  if (!user || user.role !== role) {
    return null;
  }
  
  return user;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, variables } = body;
    
    // Extract operation name from query
    const operationMatch = query.match(/(?:query|mutation)\s+(\w+)/);
    const operation = operationMatch ? operationMatch[1] : '';

    // Get auth header
    const authHeader = request.headers.get('authorization');

    // Handle LOGIN mutation
    if (operation === 'Login') {
      const { email, password } = variables;
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        return NextResponse.json({
          errors: [{ message: 'Invalid credentials' }],
        }, { status: 401 });
      }

      const token = `${user.id}-${user.role}`;
      
      return NextResponse.json({
        data: {
          login: {
            token,
            user: {
              id: user.id,
              email: user.email,
              name: user.name,
              role: user.role,
            },
          },
        },
      });
    }

    // Verify authentication for protected operations
    const currentUser = verifyToken(authHeader);
    if (!currentUser) {
      return NextResponse.json({
        errors: [{ message: 'Unauthorized' }],
      }, { status: 401 });
    }

    // Handle GetMe query
    if (operation === 'GetMe') {
      return NextResponse.json({
        data: {
          me: {
            id: currentUser.id,
            email: currentUser.email,
            name: currentUser.name,
            role: currentUser.role,
          },
        },
      });
    }

    // Handle GetProducts query
    if (operation === 'GetProducts') {
      return NextResponse.json({
        data: {
          products: products.map(p => ({ ...p })),
        },
      });
    }

    // Handle GetDashboardStats query
    if (operation === 'GetDashboardStats') {
      // Only MANAGER can access dashboard
      if (currentUser.role !== 'MANAGER') {
        return NextResponse.json({
          errors: [{ message: 'Forbidden: Manager access required' }],
        }, { status: 403 });
      }

      const categories = new Set(products.map(p => p.category));
      const lowStockProducts = products.filter(p => p.stock < 10);
      const lastUpdated = products.reduce((latest, p) => {
        return new Date(p.updatedAt) > new Date(latest) ? p.updatedAt : latest;
      }, products[0]?.updatedAt || new Date().toISOString());

      return NextResponse.json({
        data: {
          dashboardStats: {
            totalProducts: products.length,
            lowStockCount: lowStockProducts.length,
            totalCategories: categories.size,
            lastUpdated,
          },
        },
      });
    }

    // Handle AddProduct mutation
    if (operation === 'AddProduct') {
      const { input } = variables;
      
      const newProduct = {
        id: String(Date.now()),
        ...input,
        updatedAt: new Date().toISOString(),
      };
      
      products.push(newProduct);
      
      return NextResponse.json({
        data: {
          addProduct: newProduct,
        },
      });
    }

    // Handle UpdateProduct mutation
    if (operation === 'UpdateProduct') {
      const { id, input } = variables;
      
      const index = products.findIndex(p => p.id === id);
      if (index === -1) {
        return NextResponse.json({
          errors: [{ message: 'Product not found' }],
        }, { status: 404 });
      }
      
      products[index] = {
        ...products[index],
        ...input,
        updatedAt: new Date().toISOString(),
      };
      
      return NextResponse.json({
        data: {
          updateProduct: products[index],
        },
      });
    }

    return NextResponse.json({
      errors: [{ message: 'Unknown operation' }],
    }, { status: 400 });

  } catch (error) {
    console.error('GraphQL Error:', error);
    return NextResponse.json({
      errors: [{ message: 'Internal server error' }],
    }, { status: 500 });
  }
}