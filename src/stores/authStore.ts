import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, UserRole } from '../types'
import { ADMIN_CREDENTIALS } from '../config/adminCredentials'

export const DEMO_ADMIN_USER: User = {
  id: "usr-admin-1",
  name: "Admin User",
  email: "admin@centrifugegroup.co",
  role: "super_admin",
  avatar:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  permissions: [
    "products.read",
    "products.create",
    "products.update",
    "products.delete",
    "orders.read",
    "orders.update",
    "inventory.read",
    "inventory.update",
    "customers.read",
    "analytics.read",
    "settings.update",
    "projects.manage",
  ],
  createdAt: "2023-01-01T00:00:00Z",
};

export const DEMO_CUSTOMER_USER: User = {
  id: 'usr-cust-1',
  name: 'Amina Bello',
  email: 'amina.bello@apexlogistics.ng',
  role: 'customer',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  permissions: ['account.orders', 'account.profile'],
  createdAt: '2023-11-10T08:00:00Z'
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (username: string, password: string, role?: UserRole) => Promise<boolean>
  logout: () => void
  hasPermission: (permission: string) => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (username: string, password: string, _role?: UserRole) => {
        set({ isLoading: true })
        // Simulate network latency
        await new Promise((resolve) => setTimeout(resolve, 400))

        // Verify credentials against the config file — never accept blank fields
        const isValid =
          username.trim() !== '' &&
          password !== '' &&
          username.trim() === ADMIN_CREDENTIALS.username &&
          password === ADMIN_CREDENTIALS.password

        if (isValid) {
          set({ user: DEMO_ADMIN_USER, isAuthenticated: true, isLoading: false })
          return true
        }

        set({ isLoading: false })
        return false
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      hasPermission: (permission: string) => {
        const currentUser = get().user
        if (!currentUser) return false
        if (currentUser.role === 'super_admin') return true
        return currentUser.permissions.includes(permission)
      }
    }),
    {
      name: 'centrifuge-auth-storage',
      // Only persist session flags — never the credentials themselves
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
