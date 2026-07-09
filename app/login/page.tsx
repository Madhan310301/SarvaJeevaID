'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronRight, Eye, EyeOff, Shield, Heart, GraduationCap, Briefcase, Users, Building, BarChart3 } from 'lucide-react'

const ROLES = [
  { id: 'citizen', label: 'Citizen', icon: Users, color: 'var(--saffron)', desc: 'View your personal records' },
  { id: 'doctor', label: 'Doctor', icon: Heart, color: 'var(--emerald)', desc: 'Access patient health records' },
  { id: 'teacher', label: 'Teacher', icon: GraduationCap, color: 'var(--violet)', desc: 'Manage student records' },
  { id: 'employer', label: 'Employer', icon: Briefcase, color: 'var(--sky)', desc: 'Verify candidate credentials' },
  { id: 'welfare', label: 'Welfare Officer', icon: Shield, color: 'var(--gold)', desc: 'Manage citizen welfare' },
  { id: 'admin', label: 'Administrator', icon: BarChart3, color: '#A78BFA', desc: 'National policy analytics' },
]

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState('admin')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  function handleLogin() {
    setLoading(true)
    setTimeout(() => router.push('/'), 1200)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{
      background: 'linear-gradient(135deg, #050D1A 0%, #0A1628 40%, #0F1F45 100%)',
      marginLeft: 0
    }}>
      {/* Background orbs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full opacity-20" style={{
          background: 'radial-gradient(circle, rgba(255,107,53,0.5) 0%, transparent 70%)',
          top: '10%', left: '5%', filter: 'blur(60px)'
        }} />
        <div className="absolute w-80 h-80 rounded-full opacity-15" style={{
          background: 'radial-gradient(circle, rgba(0,200,150,0.5) 0%, transparent 70%)',
          bottom: '10%', right: '5%', filter: 'blur(60px)'
        }} />
        <div className="absolute w-72 h-72 rounded-full opacity-10" style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.5) 0%, transparent 70%)',
          top: '50%', right: '20%', filter: 'blur(80px)'
        }} />
      </div>

      <div className="relative w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4 animate-float inline-block">🇮🇳</div>
          <h1 className="text-3xl font-black gradient-text mb-1">SarvaJeevaID</h1>
          <p className="text-white/45 text-sm">Integrated Life Tracking System</p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <Shield size={13} className="text-emerald-400" />
            <span className="text-xs text-white/35">Government of India · Secure Portal</span>
          </div>
        </div>

        {/* Card */}
        <div className="gradient-border">
          <div className="p-8" style={{ background: 'rgba(10,22,40,0.85)', borderRadius: 16, backdropFilter: 'blur(20px)' }}>
            {/* Role selector */}
            <div className="mb-6">
              <label className="text-xs font-semibold text-white/45 tracking-widest mb-3 block">SELECT YOUR ROLE</label>
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map(role => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className="p-3 rounded-xl text-left transition-all duration-200"
                    style={{
                      background: selectedRole === role.id ? `${role.color}18` : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${selectedRole === role.id ? role.color + '50' : 'rgba(255,255,255,0.08)'}`,
                    }}
                  >
                    <role.icon size={16} style={{ color: selectedRole === role.id ? role.color : 'rgba(255,255,255,0.4)' }} className="mb-1.5" />
                    <div className="text-xs font-semibold" style={{ color: selectedRole === role.id ? role.color : 'rgba(255,255,255,0.65)' }}>{role.label}</div>
                    <div className="text-xs text-white/30 leading-tight mt-0.5">{role.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Credentials */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="text-xs font-semibold text-white/45 tracking-widest mb-2 block">SARVAJEEVARID / EMAIL</label>
                <input
                  type="text"
                  defaultValue="SJ-ADMIN-00001"
                  className="input-field"
                  placeholder="Enter SarvaJeevaID or email"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/45 tracking-widest mb-2 block">PASSWORD</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    defaultValue="Demo@1234"
                    className="input-field pr-10"
                    placeholder="Enter password"
                  />
                  <button
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/35 hover:text-white/65 transition-colors"
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Login button */}
            <button
              onClick={handleLogin}
              disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base"
              style={{ background: 'linear-gradient(135deg, var(--saffron), var(--warning))' }}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Access SarvaJeevaID Portal
                  <ChevronRight size={18} />
                </>
              )}
            </button>

            <p className="text-center text-xs text-white/30 mt-4">
              Demo credentials pre-filled · National Citizen Database v2.4
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-white/20 mt-6">
          🇮🇳 Made in India · Ministry of Electronics & IT · NIC 2024
        </p>
      </div>
    </div>
  )
}
