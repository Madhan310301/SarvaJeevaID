'use client'
import Link from 'next/link'
import { MOCK_ADMIN_STATS, MOCK_DROPOUT_ALERTS } from '@/lib/mock-data'
import {
  Users, Heart, GraduationCap, Briefcase, AlertTriangle,
  TrendingUp, Shield, ChevronRight, Activity, Award
} from 'lucide-react'

const STATS = [
  { label: 'Registered Citizens', value: (MOCK_ADMIN_STATS.totalCitizens / 1e6).toFixed(2) + 'M', icon: Users, color: 'var(--saffron)', bg: 'rgba(255,107,53,0.12)' },
  { label: 'Health Profiles', value: (MOCK_ADMIN_STATS.activeHealthProfiles / 1e6).toFixed(2) + 'M', icon: Heart, color: 'var(--emerald)', bg: 'rgba(0,200,150,0.12)' },
  { label: 'Enrolled Students', value: (MOCK_ADMIN_STATS.enrolledStudents / 1e5).toFixed(1) + 'L', icon: GraduationCap, color: 'var(--violet)', bg: 'rgba(124,58,237,0.12)' },
  { label: 'Employment Rate', value: MOCK_ADMIN_STATS.employmentRate + '%', icon: Briefcase, color: 'var(--sky)', bg: 'rgba(14,165,233,0.12)' },
  { label: 'Dropout Alerts', value: MOCK_ADMIN_STATS.dropoutAlerts.toLocaleString(), icon: AlertTriangle, color: '#EF4444', bg: 'rgba(239,68,68,0.12)' },
  { label: 'Active Welfare', value: (MOCK_ADMIN_STATS.welfareActive / 1e5).toFixed(1) + 'L', icon: Award, color: 'var(--gold)', bg: 'rgba(245,158,11,0.12)' },
]

const QUICK_LINKS = [
  { href: '/citizen/SJ-2001-A3K9P', label: 'View Citizen Profile', sub: 'SJ-2001-A3K9P', icon: '👤', color: 'var(--saffron)' },
  { href: '/healthcare', label: 'Healthcare Records', sub: 'Medical timeline & docs', icon: '🏥', color: 'var(--emerald)' },
  { href: '/education/progress/SJ-2010-X7M2Q', label: 'Academic Progress', sub: 'Charts & visualizations', icon: '📊', color: 'var(--violet)' },
  { href: '/education/dropout-alerts', label: 'Dropout Alerts', sub: `${MOCK_ADMIN_STATS.dropoutAlerts} active alerts`, icon: '🚨', color: '#EF4444' },
  { href: '/employment', label: 'Employment Profile', sub: 'Skills & job matches', icon: '💼', color: 'var(--sky)' },
  { href: '/admin', label: 'Analytics Dashboard', sub: 'National statistics', icon: '📈', color: 'var(--gold)' },
]

export default function HomePage() {
  return (
    <div className="animate-slide-in">
      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden mb-8" style={{
        background: 'linear-gradient(135deg, #0F2044 0%, #1a1f5e 50%, #0F2044 100%)',
        border: '1px solid rgba(255,255,255,0.08)'
      }}>
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20" style={{
          background: 'radial-gradient(circle, rgba(255,107,53,0.6) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)'
        }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-15" style={{
          background: 'radial-gradient(circle, rgba(0,200,150,0.6) 0%, transparent 70%)',
          transform: 'translate(-30%, 30%)'
        }} />

        <div className="relative p-10">
          <div className="flex items-start gap-6">
            <div className="text-7xl animate-float">🇮🇳</div>
            <div>
              <div className="badge badge-saffron mb-3">National Digital Infrastructure</div>
              <h1 className="text-4xl font-black mb-3">
                <span className="gradient-text">SarvaJeevaID</span>
              </h1>
              <p className="text-lg text-white/60 mb-2">Integrated Life Tracking System</p>
              <p className="text-white/45 text-sm max-w-xl leading-relaxed">
                India's unified digital identity ecosystem connecting every citizen's Healthcare, Education, Employment, and Government Welfare into a single lifetime digital record — from birth to career.
              </p>
              <div className="flex gap-3 mt-6">
                <Link href="/register" className="btn-primary">
                  Register Citizen
                  <ChevronRight size={16} />
                </Link>
                <Link href="/citizen/SJ-2001-A3K9P" className="btn-secondary">
                  View Demo Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid-3 mb-8" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {STATS.map(stat => (
          <div key={stat.label} className="stat-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
                <stat.icon size={18} style={{ color: stat.color }} />
              </div>
              <span className="text-white/50 text-sm">{stat.label}</span>
            </div>
            <div className="text-3xl font-black" style={{ color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Quick links */}
        <div className="glass-card p-6">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Activity size={18} style={{ color: 'var(--saffron)' }} />
            Quick Navigation
          </h2>
          <div className="space-y-2">
            {QUICK_LINKS.map(link => (
              <Link key={link.href} href={link.href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base" style={{ background: `${link.color}22` }}>
                  {link.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-white group-hover:text-white/90">{link.label}</div>
                  <div className="text-xs text-white/40">{link.sub}</div>
                </div>
                <ChevronRight size={14} className="text-white/25 group-hover:text-white/60 transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        {/* Recent dropout alerts */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg flex items-center gap-2">
              <AlertTriangle size={18} style={{ color: '#EF4444' }} />
              Recent Dropout Alerts
            </h2>
            <Link href="/education/dropout-alerts" className="text-xs text-white/40 hover:text-white/70 transition-colors">View all →</Link>
          </div>
          <div className="space-y-3">
            {MOCK_DROPOUT_ALERTS.slice(0, 4).map(alert => (
              <div key={alert.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-white">{alert.studentName}</div>
                  <div className="text-xs text-white/40">{alert.school} · Grade {alert.grade}</div>
                </div>
                <div className="text-right">
                  <span className={`badge ${alert.riskLevel === 'Critical' ? 'badge-danger' : alert.riskLevel === 'High' ? 'badge-warning' : 'badge-sky'} text-xs`}>
                    {alert.riskLevel}
                  </span>
                  <div className="text-xs text-white/35 mt-1">{alert.consecutiveAbsences}d absent</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Architecture modules overview */}
      <div className="glass-card p-6 mt-5">
        <h2 className="font-bold text-lg mb-5 flex items-center gap-2">
          <Shield size={18} style={{ color: 'var(--emerald)' }} />
          Platform Architecture Overview
        </h2>
        <div className="grid-4">
          {[
            { title: 'Identity Registry', desc: 'Lifetime unique SJ ID, KYC, QR smart card', icon: '🪪', color: 'var(--saffron)' },
            { title: 'Healthcare', desc: 'Medical history, prescriptions, consent-based access', icon: '❤️', color: 'var(--emerald)' },
            { title: 'Education', desc: 'Attendance, progress charts, dropout detection AI', icon: '📚', color: 'var(--violet)' },
            { title: 'Employment', desc: 'Skills, certifications, job matching', icon: '💼', color: 'var(--sky)' },
            { title: 'Welfare', desc: 'Auto eligibility, scheme notifications', icon: '🤝', color: 'var(--gold)' },
            { title: 'Consent & Privacy', desc: 'Citizen-controlled access, full audit log', icon: '🔐', color: '#A78BFA' },
            { title: 'Analytics', desc: 'National dashboards for policymakers', icon: '📊', color: '#34D399' },
            { title: 'Offline Ready', desc: 'Service workers + IndexedDB for rural areas', icon: '📡', color: '#F87171' },
          ].map(m => (
            <div key={m.title} className="p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-2xl mb-2">{m.icon}</div>
              <div className="font-semibold text-sm mb-1" style={{ color: m.color }}>{m.title}</div>
              <div className="text-xs text-white/40 leading-relaxed">{m.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
