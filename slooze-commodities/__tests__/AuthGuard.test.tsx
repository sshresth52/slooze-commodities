// __tests__/AuthGuard.test.tsx
import { render, screen } from '@testing-library/react';
import AuthGuard from '@/components/AuthGuard';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';

// Mock dependencies
jest.mock('@/context/AuthContext');
jest.mock('next/navigation');

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;
const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;
const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;

describe('AuthGuard', () => {
  const mockPush = jest.fn();

  beforeEach(() => {
    mockUseRouter.mockReturnValue({ push: mockPush } as any);
    mockUsePathname.mockReturnValue('/products');
  });

  it('redirects to login when user is not authenticated', () => {
    mockUseAuth.mockReturnValue({
      user: null,
      token: null,
      role: null,
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false,
    });

    render(
      <AuthGuard>
        <div>Protected Content</div>
      </AuthGuard>
    );

    expect(mockPush).toHaveBeenCalledWith('/login');
  });

  it('redirects unauthorized roles to products page', () => {
    mockUseAuth.mockReturnValue({
      user: { id: '1', email: 'test@test.com', name: 'Test', role: 'STORE_KEEPER' },
      token: 'token',
      role: 'STORE_KEEPER',
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false,
    });

    mockUsePathname.mockReturnValue('/dashboard');

    render(
      <AuthGuard allowedRoles={['MANAGER']}>
        <div>Protected Content</div>
      </AuthGuard>
    );

    expect(mockPush).toHaveBeenCalledWith('/products');
  });
});