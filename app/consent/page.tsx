'use client'
import { MOCK_CONSENT_RECORDS, MOCK_AUDIT_LOG } from '@/lib/mock-data'
import { Shield, Trash2, Plus, CheckCircle, Clock, Eye } from 'lucide-react'
import { useState } from 'react'

export default function ConsentPage() {
  const [consents, setConsents] = useState(MOCK_CONSENT_RECORDS)
  const [showRevoke, setShowRevoke] = useState<string | null>(null)

  function revoke(id: string) {
    setConsents(c => c.map(cs => cs.id === id ? { ...cs, status: 'Revoked' } : cs))
    setShowRevoke(null)
  }

  return (
    <div className="animate-slide-in">
      <div className="page-header flex items-start justify-between">
        <div>
          <h1>Consent & Privacy Management</h1>
          <p>Citizen-controlled data access — you decide who sees what</p>
        </div>
        <button className="btn-primary"><Plus size={15} />Grant New Access</button>
      </div>

      {/* Info Banner */}
      <div className="alert-info mb-6">
        <div className="font-semibold text-sky-300 text-sm mb-1">🔐 Your Data, Your Control</div>
        <div className="text-xs text-white/55">Every access to your SarvaJeevaID data is logged. You can revoke any permission at any time, immediately stopping access. All changes are recorded in the immutable audit trail.</div>
      </div>

      {/* Active consents */}
      <div className="glass-card p-6 mb-6">
        <h3 className="font-bold text-base mb-4 flex items-center gap-2">
          <Shield size={16} style={{ color: 'var(--emerald)' }} />
          Active Data Access Grants
        </h3>
        <div className="space-y-3">
          {consents.map(c => (
            <div key={c.id} className="flex items-center gap-4 p-4 rounded-xl" style={{
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${c.status === 'Active' ? 'rgba(0,200,150,0.2)' : c.status === 'Revoked' ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.07)'}`
            }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                style={{ background: c.status === 'Active' ? 'rgba(0,200,150,0.12)' : 'rgba(255,255,255,0.05)' }}>
                {c.role === 'Doctor' ? '👨‍⚕️' : c.role === 'Employer' ? '🏢' : c.role === 'Teacher' ? '👩‍🏫' : '🏛️'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-semibold text-sm">{c.grantedTo}</span>
                  <span className="badge badge-sky text-xs">{c.role}</span>
                </div>
                <div className="text-xs text-white/45">{c.dataType}</div>
                <div className="text-xs text-white/35 mt-0.5">Purpose: {c.purpose} · Expires: {c.expiresOn}</div>
              </div>
              <span className={`badge text-xs flex-shrink-0 ${c.status === 'Active' ? 'badge-emerald' : c.status === 'Expired' ? 'badge-warning' : 'badge-danger'}`}>
                {c.status === 'Active' ? <CheckCircle size={10} /> : c.status === 'Expired' ? <Clock size={10} /> : null}
                {c.status}
              </span>
              {c.status === 'Active' && (
                <button onClick={() => setShowRevoke(c.id)} className="btn-secondary text-xs py-1.5 px-3 flex-shrink-0">
                  <Trash2 size={11} />Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Audit Log */}
      <div className="glass-card p-6">
        <h3 className="font-bold text-base mb-4 flex items-center gap-2">
          <Eye size={16} style={{ color: 'var(--violet)' }} />
          Complete Audit Trail
        </h3>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Actor</th>
                <th>Action</th>
                <th>Module</th>
                <th>Purpose</th>
                <th>IP</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_AUDIT_LOG.map(log => (
                <tr key={log.id}>
                  <td className="font-medium text-sm">{log.actor}</td>
                  <td className="text-xs text-white/65">{log.action}</td>
                  <td><span className="badge badge-sky text-xs">{log.module}</span></td>
                  <td className="text-xs text-white/45">{log.purpose}</td>
                  <td className="font-mono text-xs text-white/35">{log.ip}</td>
                  <td className="text-xs text-white/45">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-xs text-white/30 text-center">
          🔒 Audit logs are immutable and tamper-proof · Stored encrypted on secure government servers
        </div>
      </div>

      {/* Revoke confirmation */}
      {showRevoke && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.8)' }}>
          <div className="glass-card p-8 max-w-sm w-full text-center">
            <div className="text-4xl mb-3">⚠️</div>
            <h3 className="font-bold text-lg mb-2">Confirm Revoke Access</h3>
            <p className="text-sm text-white/55 mb-6">This will immediately stop all access. The action is logged in your audit trail.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowRevoke(null)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={() => revoke(showRevoke)} className="flex-1 justify-center py-2.5 px-4 rounded-xl font-semibold text-sm" style={{ background: 'linear-gradient(135deg, #EF4444, #DC2626)', color: 'white' }}>
                Revoke Access
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
