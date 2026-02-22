// __tests__/Sidebar.test.tsx
import { render, screen } from '@testing-library/react';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';

jest.mock('@/context/AuthContext');
jest.mock('next/navigation');

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;
const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;

describe('Sidebar', () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue('/products');
  });

  it('shows Dashboard link only for MANAGER role', () => {
    mockUseAuth.mockReturnValue({
      user: { id: '1', email: 'manager@test.com', name: 'Manager', role: 'MANAGER' },
      token: 'token',
      role: 'MANAGER',
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false,
    });

    render(<Sidebar />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Products')).toBeInTheDocument();
  });

  it('hides Dashboard link for STORE_KEEPER role', () => {
    mockUseAuth.mockReturnValue({
      user: { id: '2', email: 'keeper@test.com', name: 'Keeper', role: 'STORE_KEEPER' },
      token: 'token',
      role: 'STORE_KEEPER',
      login: jest.fn(),
      logout: jest.fn(),
      isLoading: false,
    });

    render(<Sidebar />);
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
    expect(screen.getByText('Products')).toBeInTheDocument();
  });
});