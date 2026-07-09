'use client'
import { MOCK_HEALTH_RECORDS, MOCK_CITIZENS, MOCK_CONSENT_RECORDS } from '@/lib/mock-data'
import { Heart, Upload, Eye, Lock, AlertCircle, FileText, QrCode, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'

const RECORD_TYPE_COLORS: Record<string, string> = {
  Prescription: 'var(--emerald)',
  'Lab Report': 'var(--sky)',
  'X-Ray': 'var(--violet)',
  Vaccination: 'var(--gold)',
}

export default function HealthcarePage() {
  const citizen = MOCK_CITIZENS[0]
  const [showQR, setShowQR] = useState(false)
  const [expandedRec, setExpandedRec] = useState<string | null>(null)

  return (
    <div className="animate-slide-in">
      <div className="page-header flex items-start justify-between">
        <div>
          <h1>Healthcare Records</h1>
          <p>Complete digital health history · {citizen.name} · {citizen.id}</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowQR(true)} className="btn-secondary">
            <QrCode size={15} /> Emergency QR
          </button>
          <button className="btn-emerald">
            <Upload size={15} /> Upload Record
          </button>
        </div>
      </div>

      {/* Health summary cards */}
      <div className="grid-4 mb-6">
        {[
          { label: 'Blood Group', value: citizen.bloodGroup, icon: '🩸', color: 'var(--saffron)' },
          { label: 'Allergies', value: 'None Recorded', icon: '⚠️', color: 'var(--gold)' },
          { label: 'Last Checkup', value: 'Nov 10, 2024', icon: '🏥', color: 'var(--emerald)' },
          { label: 'Vaccinations', value: '12 / 14', icon: '💉', color: 'var(--violet)' },
        ].map(c => (
          <div key={c.label} className="stat-card text-center">
            <div className="text-3xl mb-2">{c.icon}</div>
            <div className="font-bold text-lg" style={{ color: c.color }}>{c.value}</div>
            <div className="text-xs text-white/45 mt-1">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        {/* Medical timeline */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-base mb-5 flex items-center gap-2">
            <Heart size={16} style={{ color: 'var(--emerald)' }} />
            Medical History Timeline
          </h3>
          <div className="space-y-3">
            {MOCK_HEALTH_RECORDS.map(rec => {
              const isOpen = expandedRec === rec.id
              const typeColor = RECORD_TYPE_COLORS[rec.type] || 'var(--sky)'
              return (
                <div key={rec.id} className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <button
                    className="w-full text-left p-4 flex items-center gap-3"
                    onClick={() => setExpandedRec(isOpen ? null : rec.id)}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                      style={{ background: `${typeColor}18` }}>
                      {rec.type === 'Prescription' ? '💊' : rec.type === 'Lab Report' ? '🧪' : rec.type === 'X-Ray' ? '🩻' : '💉'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-semibold text-sm">{rec.diagnosis}</span>
                        <span className="badge text-xs px-2" style={{ background: `${typeColor}18`, color: typeColor }}>{rec.type}</span>
                        {!rec.authorized && <Lock size={12} className="text-red-400" />}
                      </div>
                      <div className="text-xs text-white/40">{rec.doctor} · {rec.hospital}</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-xs text-white/50">{rec.date}</div>
                      <ChevronDown size={14} className={`text-white/30 ml-auto mt-1 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 border-t border-white/06">
                      {rec.medicines.length > 0 && (
                        <div className="mt-3 mb-2">
                          <div className="text-xs text-white/40 mb-1 font-semibold">MEDICINES</div>
                          <div className="flex flex-wrap gap-1.5">
                            {rec.medicines.map(m => (
                              <span key={m} className="badge badge-emerald text-xs">{m}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      {rec.notes && (
                        <div className="mt-2">
                          <div className="text-xs text-white/40 mb-1 font-semibold">DOCTOR'S NOTES</div>
                          <div className="text-sm text-white/65">{rec.notes}</div>
                        </div>
                      )}
                      {!rec.authorized && (
                        <div className="alert-danger mt-3 flex items-center gap-2">
                          <Lock size={14} className="text-red-400" />
                          <span className="text-sm text-red-300">Access restricted — requires patient consent</span>
                        </div>
                      )}
                      <div className="flex gap-2 mt-3">
                        <button className="btn-secondary text-xs py-1.5 px-3"><Eye size={12} /> View Document</button>
                        <button className="btn-secondary text-xs py-1.5 px-3"><FileText size={12} /> Download</button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-4">
          {/* Doctor access */}
          <div className="glass-card p-5">
            <h3 className="font-bold text-sm mb-4 text-white/80">Authorized Doctors</h3>
            <div className="space-y-3">
              {MOCK_CONSENT_RECORDS.filter(c => c.role === 'Doctor').map(c => (
                <div key={c.id} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-900/40 flex items-center justify-center text-sm font-bold text-emerald-400">
                    Dr
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{c.grantedTo}</div>
                    <div className="text-xs text-white/40">Until {c.expiresOn}</div>
                  </div>
                  <span className={`badge text-xs ${c.status === 'Active' ? 'badge-emerald' : 'badge-warning'}`}>{c.status}</span>
                </div>
              ))}
            </div>
            <button className="btn-secondary w-full justify-center mt-4 text-sm">+ Grant Access</button>
          </div>

          {/* Health alerts */}
          <div className="glass-card p-5">
            <h3 className="font-bold text-sm mb-4 text-white/80">Health Risk Alerts</h3>
            <div className="space-y-2">
              <div className="alert-success flex items-center gap-2 py-2.5">
                <span className="text-emerald-400">✓</span>
                <span className="text-sm text-emerald-300">Blood pressure normal</span>
              </div>
              <div className="alert-warning flex items-center gap-2 py-2.5">
                <AlertCircle size={14} className="text-orange-400" />
                <span className="text-sm text-orange-300">Typhoid booster due in 2026</span>
              </div>
              <div className="alert-info flex items-center gap-2 py-2.5">
                <span className="text-sky-400">ℹ</span>
                <span className="text-sm text-sky-300">2/14 vaccinations pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency QR Modal */}
      {showQR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.8)' }}>
          <div className="glass-card p-8 max-w-sm w-full text-center">
            <div className="text-4xl mb-3">🚨</div>
            <h3 className="font-bold text-lg mb-1">Emergency Access QR</h3>
            <p className="text-white/50 text-sm mb-5">Scan to access critical health info without login</p>
            <div className="p-4 bg-white rounded-2xl inline-block mb-4">
              <QRCodeSVG value={`EMERGENCY:${citizen.id}:BLOOD:${citizen.bloodGroup}:ALLERGIES:NONE`} size={180} />
            </div>
            <div className="text-xs text-white/40 mb-5">Contains: Blood group, Allergies, Emergency contacts only</div>
            <button onClick={() => setShowQR(false)} className="btn-secondary w-full justify-center">Close</button>
          </div>
        </div>
      )}
    </div>
  )
}
