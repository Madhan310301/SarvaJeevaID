'use client'
import { MOCK_DROPOUT_ALERTS } from '@/lib/mock-data'
import { AlertTriangle, User, CheckCircle, MessageSquare, UserPlus } from 'lucide-react'
import { useState } from 'react'

type Alert = {
  id: string
  studentName: string
  sarvaId: string
  school: string
  grade: string
  consecutiveAbsences: number
  riskLevel: 'Critical' | 'High' | 'Medium' | 'Low'
  lastSeen: string
  officerAssigned: string | null
  status: string
  notes?: string
}

const RISK_COLOR: Record<string, string> = {
  Critical: '#EF4444',
  High: '#F97316',
  Medium: 'var(--gold)',
  Low: 'var(--emerald)',
}

export default function DropoutAlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_DROPOUT_ALERTS as unknown as Alert[])
  const [selected, setSelected] = useState<Alert | null>(null)
  const [note, setNote] = useState('')

  function resolve(id: string) {
    setAlerts(a => a.map(alert => alert.id === id ? { ...alert, status: 'Resolved', notes: note || alert.notes } : alert))
    setSelected(null)
  }

  function assignOfficer(id: string) {
    setAlerts(a => a.map(alert => alert.id === id ? { ...alert, officerAssigned: 'Rajesh Kumar', status: 'Investigating' } : alert))
  }

  const stats = {
    total: alerts.length,
    critical: alerts.filter(a => a.riskLevel === 'Critical').length,
    high: alerts.filter(a => a.riskLevel === 'High').length,
    resolved: alerts.filter(a => a.status === 'Resolved').length,
  }

  return (
    <div className="animate-slide-in">
      <div className="page-header">
        <h1>Dropout Alert Dashboard</h1>
        <p>Automated detection of at-risk students based on attendance patterns</p>
      </div>

      {/* Summary */}
      <div className="grid-4 mb-6">
        {[
          { label: 'Total Alerts', value: stats.total, color: 'var(--saffron)' },
          { label: 'Critical', value: stats.critical, color: '#EF4444' },
          { label: 'High Risk', value: stats.high, color: '#F97316' },
          { label: 'Resolved', value: stats.resolved, color: 'var(--emerald)' },
        ].map(s => (
          <div key={s.label} className="stat-card text-center">
            <div className="text-3xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-white/45 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div className="alert-info mb-6">
        <div className="font-semibold text-sky-300 text-sm mb-1">🤖 Automated Detection System</div>
        <div className="text-xs text-white/55">
          Students absent for <strong className="text-white/80">3+ consecutive days</strong> are automatically flagged. The system notifies the assigned Child Welfare Officer, generates a case record, and logs all investigation notes for accountability.
        </div>
      </div>

      {/* Alert cards */}
      <div className="space-y-3 mb-0">
        {alerts.map(alert => (
          <div key={alert.id} className="glass-card p-5" style={{
            borderLeft: `3px solid ${RISK_COLOR[alert.riskLevel] || 'var(--gold)'}`,
          }}>
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${RISK_COLOR[alert.riskLevel]}18` }}>
                <AlertTriangle size={20} style={{ color: RISK_COLOR[alert.riskLevel] }} />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <span className="font-bold text-base">{alert.studentName}</span>
                  <span className="badge text-xs px-2" style={{ background: `${RISK_COLOR[alert.riskLevel]}18`, color: RISK_COLOR[alert.riskLevel] }}>
                    {alert.riskLevel} Risk
                  </span>
                  <span className={`badge text-xs ${alert.status === 'Resolved' ? 'badge-emerald' : alert.status === 'Investigating' ? 'badge-sky' : 'badge-warning'}`}>
                    {alert.status}
                  </span>
                </div>
                <div className="text-xs text-white/45 mb-2 font-mono">{alert.sarvaId} · {alert.school} · Grade {alert.grade}</div>
                <div className="flex items-center gap-4 text-xs text-white/55">
                  <span>🚫 {alert.consecutiveAbsences} consecutive absences</span>
                  <span>📅 Last seen: {alert.lastSeen}</span>
                  {alert.officerAssigned && <span>👮 Officer: {alert.officerAssigned}</span>}
                </div>
                {alert.notes && (
                  <div className="mt-2 text-xs text-white/50 bg-white/5 rounded-lg px-3 py-2">
                    📝 {alert.notes}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 flex-shrink-0">
                {alert.status !== 'Resolved' && (
                  <>
                    {!alert.officerAssigned && (
                      <button onClick={() => assignOfficer(alert.id)} className="btn-secondary text-xs py-1.5 px-3">
                        <UserPlus size={12} /> Assign Officer
                      </button>
                    )}
                    <button onClick={() => setSelected(alert)} className="btn-primary text-xs py-1.5 px-3">
                      <MessageSquare size={12} /> Add Note & Resolve
                    </button>
                  </>
                )}
                {alert.status === 'Resolved' && (
                  <span className="badge badge-emerald"><CheckCircle size={12} /> Resolved</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Resolve modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.8)' }}>
          <div className="glass-card p-8 max-w-md w-full">
            <h3 className="font-bold text-lg mb-1">Resolve Case – {selected.studentName}</h3>
            <p className="text-sm text-white/50 mb-4">Add investigation notes before resolving</p>
            <textarea
              className="input-field mb-4 h-28 resize-none"
              placeholder="Enter case investigation notes..."
              value={note}
              onChange={e => setNote(e.target.value)}
            />
            <div className="flex gap-3">
              <button onClick={() => setSelected(null)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={() => resolve(selected.id)} className="btn-emerald flex-1 justify-center">
                <CheckCircle size={15} /> Mark Resolved
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
