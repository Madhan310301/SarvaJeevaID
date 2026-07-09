'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { generateSarvaJeevaID } from '@/lib/sarvajeeva-id'
import { Check, ChevronRight, User, Users, ScanLine, QrCode, Copy, Download } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'

const STEPS = ['Personal Info', 'Guardian', 'Aadhaar KYC', 'Generate ID']

export default function RegisterPage() {
  const [step, setStep] = useState(0)
  const [generatedID, setGeneratedID] = useState('')
  const [form, setForm] = useState({
    firstName: '', lastName: '', dob: '', gender: '', bloodGroup: '',
    village: '', district: '', state: '',
    guardianName: '', guardianRelation: '', guardianPhone: '',
    aadhaarLast4: '', aadhaarVerified: false,
  })
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const router = useRouter()

  function upd(key: string, val: string) { setForm(f => ({ ...f, [key]: val })) }

  function nextStep() {
    if (step === 2) {
      setLoading(true)
      setTimeout(() => {
        const year = form.dob ? new Date(form.dob).getFullYear() : 2000
        setGeneratedID(generateSarvaJeevaID(year))
        setLoading(false)
        setStep(3)
      }, 1500)
    } else setStep(s => s + 1)
  }

  function copyID() {
    navigator.clipboard.writeText(generatedID)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-2xl mx-auto animate-slide-in">
      <div className="page-header">
        <h1>Citizen Registration</h1>
        <p>Register a new citizen and generate their SarvaJeevaID</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-3 mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`step-dot flex-shrink-0 ${i < step ? 'done' : i === step ? 'active' : 'inactive'}`}>
              {i < step ? <Check size={13} /> : i + 1}
            </div>
            <span className={`text-sm font-medium ${i === step ? 'text-white' : i < step ? 'text-emerald-400' : 'text-white/35'}`}>{s}</span>
            {i < STEPS.length - 1 && (
              <div className="h-px flex-1" style={{
                background: i < step ? 'var(--emerald)' : 'rgba(255,255,255,0.1)'
              }} />
            )}
          </div>
        ))}
      </div>

      <div className="glass-card p-8">
        {/* Step 0 – Personal Info */}
        {step === 0 && (
          <div className="space-y-5 animate-slide-in">
            <h2 className="font-bold text-lg flex items-center gap-2"><User size={18} style={{ color: 'var(--saffron)' }} />Personal Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">FIRST NAME</label>
                <input className="input-field" placeholder="Arjun" value={form.firstName} onChange={e => upd('firstName', e.target.value)} />
              </div>
              <div>
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">LAST NAME</label>
                <input className="input-field" placeholder="Sharma" value={form.lastName} onChange={e => upd('lastName', e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">DATE OF BIRTH</label>
                <input type="date" className="input-field" value={form.dob} onChange={e => upd('dob', e.target.value)} />
              </div>
              <div>
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">GENDER</label>
                <select className="input-field" value={form.gender} onChange={e => upd('gender', e.target.value)}>
                  <option value="">Select</option>
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">BLOOD GROUP</label>
                <select className="input-field" value={form.bloodGroup} onChange={e => upd('bloodGroup', e.target.value)}>
                  <option value="">Select</option>
                  {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(bg => <option key={bg}>{bg}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">STATE</label>
                <select className="input-field" value={form.state} onChange={e => upd('state', e.target.value)}>
                  <option value="">Select State</option>
                  {['Uttar Pradesh','Bihar','Rajasthan','Maharashtra','Karnataka','Tamil Nadu','West Bengal','Madhya Pradesh','Gujarat','Odisha'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">DISTRICT</label>
                <input className="input-field" placeholder="e.g. Lucknow" value={form.district} onChange={e => upd('district', e.target.value)} />
              </div>
              <div>
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">VILLAGE / TOWN</label>
                <input className="input-field" placeholder="e.g. Rampur" value={form.village} onChange={e => upd('village', e.target.value)} />
              </div>
            </div>
          </div>
        )}

        {/* Step 1 – Guardian */}
        {step === 1 && (
          <div className="space-y-5 animate-slide-in">
            <h2 className="font-bold text-lg flex items-center gap-2"><Users size={18} style={{ color: 'var(--violet)' }} />Guardian Information</h2>
            <div>
              <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">GUARDIAN NAME</label>
              <input className="input-field" placeholder="Full Name" value={form.guardianName} onChange={e => upd('guardianName', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">RELATIONSHIP</label>
                <select className="input-field" value={form.guardianRelation} onChange={e => upd('guardianRelation', e.target.value)}>
                  <option value="">Select</option>
                  <option>Father</option><option>Mother</option><option>Grandparent</option><option>Legal Guardian</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">MOBILE NUMBER</label>
                <input className="input-field" placeholder="+91 XXXXXXXXXX" value={form.guardianPhone} onChange={e => upd('guardianPhone', e.target.value)} />
              </div>
            </div>
            <div className="alert-info mt-4">
              <p className="text-sm text-sky-300 font-semibold mb-1">ℹ️ Guardian Consent</p>
              <p className="text-xs text-white/55">Guardian information is required for minors (age &lt; 18). The guardian will receive SMS/WhatsApp notifications about the citizen's welfare and can manage consent settings.</p>
            </div>
          </div>
        )}

        {/* Step 2 – Aadhaar KYC */}
        {step === 2 && (
          <div className="space-y-5 animate-slide-in">
            <h2 className="font-bold text-lg flex items-center gap-2"><ScanLine size={18} style={{ color: 'var(--gold)' }} />Aadhaar KYC Verification</h2>
            <div className="p-6 rounded-2xl text-center" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
              <div className="text-4xl mb-3">🆔</div>
              <p className="text-sm text-white/60 mb-4">Enter last 4 digits of Aadhaar for simulation. In production, this integrates with UIDAI's OTP-based eKYC API.</p>
              <div className="max-w-xs mx-auto">
                <label className="text-xs text-white/45 font-semibold tracking-widest mb-2 block">LAST 4 DIGITS OF AADHAAR</label>
                <input
                  className="input-field text-center text-xl tracking-widest"
                  maxLength={4}
                  placeholder="XXXX"
                  value={form.aadhaarLast4}
                  onChange={e => upd('aadhaarLast4', e.target.value.replace(/\D/g, ''))}
                />
              </div>
              {form.aadhaarLast4.length === 4 && (
                <div className="alert-success mt-4 text-left">
                  <div className="text-emerald-400 font-semibold text-sm">✅ Aadhaar verified (simulated)</div>
                  <div className="text-xs text-white/50 mt-1">Hash stored securely. Original number never recorded.</div>
                </div>
              )}
            </div>

            {loading && (
              <div className="flex items-center justify-center gap-3 py-4">
                <div className="w-6 h-6 border-2 border-saffron border-t-transparent rounded-full animate-spin" style={{ borderColor: 'rgba(255,107,53,0.3)', borderTopColor: 'var(--saffron)' }} />
                <span className="text-white/60 text-sm">Generating SarvaJeevaID…</span>
              </div>
            )}
          </div>
        )}

        {/* Step 3 – Generated ID */}
        {step === 3 && generatedID && (
          <div className="animate-slide-in">
            <div className="text-center mb-6">
              <div className="text-5xl mb-3">🎉</div>
              <h2 className="font-bold text-xl mb-1">SarvaJeevaID Generated!</h2>
              <p className="text-white/50 text-sm">This is the lifetime digital identity of the citizen</p>
            </div>

            {/* ID Card preview */}
            <div className="id-card mb-6">
              <div className="flex items-start justify-between relative z-10">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">🇮🇳</span>
                    <div>
                      <div className="text-xs text-white/50 font-semibold tracking-widest">SARVAJEEVAید</div>
                      <div className="text-xs text-white/40">Integrated Life Tracking System</div>
                    </div>
                  </div>
                  <div className="text-2xl font-black tracking-wider mb-3" style={{ color: 'var(--gold)', fontFamily: 'monospace' }}>
                    {generatedID}
                  </div>
                  <div className="space-y-1 text-sm">
                    <div><span className="text-white/40">Name:</span> <span className="font-semibold">{form.firstName || 'Citizen'} {form.lastName}</span></div>
                    <div><span className="text-white/40">DOB:</span> <span>{form.dob || '—'}</span></div>
                    <div><span className="text-white/40">Gender:</span> <span>{form.gender || '—'}</span></div>
                    <div><span className="text-white/40">State:</span> <span>{form.state || '—'}</span></div>
                  </div>
                </div>
                <div className="p-2 bg-white rounded-xl">
                  <QRCodeSVG value={generatedID} size={100} />
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 relative z-10">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400 font-semibold">Active</span>
                <span className="text-xs text-white/30 ml-auto">Issued: {new Date().toLocaleDateString('en-IN')}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={copyID} className="btn-secondary flex-1 justify-center">
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied!' : 'Copy ID'}
              </button>
              <button className="btn-primary flex-1 justify-center" onClick={() => router.push(`/citizen/${generatedID}`)}>
                View Profile
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Navigation */}
        {step < 3 && (
          <div className="flex justify-between mt-8 pt-6 border-t border-white/08">
            <button
              onClick={() => setStep(s => Math.max(0, s - 1))}
              disabled={step === 0}
              className="btn-secondary"
            >
              Back
            </button>
            <button onClick={nextStep} className="btn-primary" disabled={loading}>
              {step === 2 ? 'Generate SarvaJeevaID' : 'Continue'}
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
