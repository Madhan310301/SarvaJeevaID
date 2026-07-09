'use client'
import { MOCK_WELFARE_SCHEMES } from '@/lib/mock-data'
import { CheckCircle, XCircle, Bell, FileText } from 'lucide-react'
import { useState } from 'react'

export default function WelfarePage() {
  const [schemes, setSchemes] = useState(MOCK_WELFARE_SCHEMES)
  const [notification, setNotification] = useState<string | null>(null)

  function apply(id: string) {
    setSchemes(s => s.map(sc => sc.id === id ? { ...sc, status: 'Applied', appliedDate: new Date().toISOString().split('T')[0] } : sc))
    setNotification('Application submitted successfully! You will receive SMS confirmation within 24 hours.')
    setTimeout(() => setNotification(null), 4000)
  }

  return (
    <div className="animate-slide-in">
      <div className="page-header">
        <h1>Government Welfare Schemes</h1>
        <p>Auto-evaluated eligibility based on your SarvaJeevaID profile</p>
      </div>

      {notification && (
        <div className="alert-success mb-4 flex items-center gap-2">
          <CheckCircle size={16} className="text-emerald-400" />
          <span className="text-sm text-emerald-200">{notification}</span>
        </div>
      )}

      {/* Eligibility summary */}
      <div className="grid-4 mb-6">
        {[
          { label: 'Total Schemes', val: schemes.length, color: 'var(--saffron)' },
          { label: 'Eligible', val: schemes.filter(s => s.eligible).length, color: 'var(--emerald)' },
          { label: 'Active', val: schemes.filter(s => s.status === 'Active').length, color: 'var(--sky)' },
          { label: 'Pending', val: schemes.filter(s => s.status === 'Applied' || s.status === 'Pending').length, color: 'var(--gold)' },
        ].map(s => (
          <div key={s.label} className="stat-card text-center">
            <div className="text-3xl font-black" style={{ color: s.color }}>{s.val}</div>
            <div className="text-xs text-white/45 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Eligibility banner */}
      <div className="alert-info mb-6">
        <div className="font-semibold text-sky-300 text-sm mb-1">🤖 Auto-Eligibility Engine</div>
        <div className="text-xs text-white/55">Eligibility is evaluated automatically based on your age, income level, state, education status, and other profile data linked to your SarvaJeevaID. No paperwork required for initial screening.</div>
      </div>

      {/* Schemes grid */}
      <div className="grid-2" style={{ gap: 16 }}>
        {schemes.map(scheme => (
          <div key={scheme.id} className="glass-card p-6" style={{
            borderLeft: `3px solid ${scheme.eligible ? 'var(--emerald)' : 'rgba(255,255,255,0.1)'}`
          }}>
            <div className="flex items-start gap-4">
              <div className="text-3xl">{scheme.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h3 className="font-bold text-base">{scheme.name}</h3>
                  {scheme.eligible ? (
                    <span className="badge badge-emerald"><CheckCircle size={10} /> Eligible</span>
                  ) : (
                    <span className="badge badge-danger"><XCircle size={10} /> Not Eligible</span>
                  )}
                </div>
                <div className="text-xs text-white/40 mb-2">{scheme.ministry}</div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-semibold" style={{ color: 'var(--gold)' }}>{scheme.amount}</span>
                  <span className="badge badge-sky text-xs">{scheme.benefit}</span>
                </div>
                {scheme.appliedDate && (
                  <div className="text-xs text-white/35 mt-1">Applied: {scheme.appliedDate}</div>
                )}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/06 flex items-center justify-between">
              <span className={`badge text-xs ${scheme.status === 'Active' ? 'badge-emerald' : scheme.status === 'Applied' ? 'badge-sky' : scheme.status === 'Pending' ? 'badge-warning' : 'badge-danger'}`}>
                {scheme.status}
              </span>
              <div className="flex gap-2">
                <button className="btn-secondary text-xs py-1.5 px-3"><FileText size={11} />Details</button>
                {scheme.eligible && scheme.status !== 'Active' && scheme.status !== 'Applied' && (
                  <button onClick={() => apply(scheme.id)} className="btn-emerald text-xs py-1.5 px-3">
                    <Bell size={11} /> Apply Now
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
