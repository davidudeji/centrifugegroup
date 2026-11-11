import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import { brandAssets } from '../assets'
import { Eye, EyeOff, ArrowRight, Terminal } from 'lucide-react'

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate()
  const { login, isLoading, isAuthenticated } = useAuthStore()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  // Redirect already-authenticated administrators away from the login page
  if (isAuthenticated) {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const success = await login(username, password, 'super_admin')
    if (success) {
      navigate('/admin')
    } else {
      setError('Invalid username or password. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col items-center justify-center px-4">
      {/* Subtle background grid — brand blue at 3% opacity */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(rgba(0,141,218,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,141,218,1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative w-full max-w-sm">
        {/* Brand header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6" aria-label="Centrifuge Group homepage">
            <span className="h-8 w-9 shrink-0 overflow-hidden">
              <img src={brandAssets.logo} alt="" aria-hidden="true" className="max-w-none h-8 w-auto object-contain object-left" />
            </span>
            <span className="font-heading font-bold text-[#0F2C59]">Centrifuge Group</span>
          </Link>

          <div className="flex items-center justify-center gap-2 mb-3">
            <Terminal className="h-4 w-4 text-[#008DDA]" aria-hidden="true" />
            <span className="text-xs font-mono font-bold text-[#008DDA] tracking-widest uppercase">Admin Access</span>
          </div>

          <h1 className="font-heading font-bold text-2xl text-[#0F2C59]">Admin Portal</h1>
          <p className="text-sm text-[#64748B] mt-1">Sign in to manage your website.</p>
        </div>

        {/* Login card */}
        <div className="bg-white rounded-[8px] border border-[#E2E8F0] shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Username field */}
            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1.5" htmlFor="admin-username">
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full h-11 px-4 bg-[#F5F7FA] border border-[#E2E8F0] rounded-[4px] text-sm text-[#1A1A1A] placeholder-[#94A3B8] focus:outline-none focus:border-[#008DDA] focus:ring-2 focus:ring-[#008DDA]/20 transition-colors"
              />
            </div>

            {/* Password field */}
            <div>
              <label className="block text-xs font-semibold text-[#64748B] mb-1.5" htmlFor="admin-password">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 px-4 pr-11 bg-[#F5F7FA] border border-[#E2E8F0] rounded-[4px] text-sm text-[#1A1A1A] placeholder-[#94A3B8] focus:outline-none focus:border-[#008DDA] focus:ring-2 focus:ring-[#008DDA]/20 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B] transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Inline error message */}
            {error && (
              <p
                role="alert"
                className="text-xs text-[#EF4444] bg-[#EF4444]/10 border border-[#EF4444]/20 rounded-[4px] px-3 py-2"
              >
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-[#008DDA] text-white rounded-[4px] text-sm font-bold hover:bg-[#0077B6] active:bg-[#005F9E] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <span className="inline-block h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" aria-hidden="true" />
                  Authenticating…
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[#64748B] mt-6">
          <Link to="/" className="hover:text-[#0F2C59] transition-colors">← Back to Corporate Site</Link>
        </p>
      </div>
    </div>
  )
}

export default AdminLoginPage
