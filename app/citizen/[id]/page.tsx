'use client'
import { MOCK_CITIZENS, MOCK_HEALTH_RECORDS, MOCK_WELFARE_SCHEMES, MOCK_CONSENT_RECORDS } from '@/lib/mock-data'
import { QRCodeSVG } from 'qrcode.react'
import Link from 'next/link'
import { Heart, GraduationCap, Briefcase, HandHeart, Shield, ChevronRight, MapPin, Calendar, Phone } from 'lucide-react'

export default function CitizenProfilePage({ params }: { params: { id: string } }) {
  const citizen = MOCK_CITIZENS.find(c => c.id === params.id) || MOCK_CITIZENS[0]

  const MODULE_CARDS = [
    { label: 'Healthcare', icon: '❤️', color: 'var(--emerald)', href: '/healthcare', stat: `${MOCK_HEALTH_RECORDS.length} records`, sub: 'Last visit: Nov 2024' },
    { label: 'Education', icon: '📚', color: 'var(--violet)', href: '/education/progress/SJ-2010-X7M2Q', stat: 'Class 10', sub: 'Avg: 88.2%' },
    { label: 'Employment', icon: '💼', color: 'var(--sky)', href: '/employment', stat: '2 yrs exp', sub: 'TechBridge Solutions' },
    { label: 'Welfare', icon: '🤝', color: 'var(--gold)', href: '/welfare', stat: `${MOCK_WELFARE_SCHEMES.filter(s => s.eligible).length} schemes`, sub: 'Ayushman Active' },
    { label: 'Consent', icon: '🔐', color: '#A78BFA', href: '/consent', stat: `${MOCK_CONSENT_RECORDS.filter(c => c.status === 'Active').length} active`, sub: 'Review permissions' },
  ]

  return (
    <div className="animate-slide-in">
      {/* Header */}
      <div className="page-header">
        <h1>Citizen Profile</h1>
        <p>Complete lifetime digital identity record</p>
      </div>

      {/* Profile Hero */}
      <div className="grid-2 mb-6" style={{ gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        {/* Main card */}
        <div className="id-card" style={{ cursor: 'default' }}>
          <div className="flex items-start gap-6 relative z-10">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, rgba(255,107,53,0.3), rgba(124,58,237,0.3))', border: '2px solid rgba(255,255,255,0.15)' }}>
              {citizen.gender === 'Female' ? '👩' : '👨'}
            </div>
            <div className="flex-1">
              <div className="badge badge-emerald mb-2">✓ KYC Verified</div>
              <h2 className="text-2xl font-black mb-1">{citizen.name}</h2>
              <div className="font-mono text-lg mb-3" style={{ color: 'var(--gold)' }}>{citizen.id}</div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                <div className="flex items-center gap-2 text-white/55"><Calendar size={13} /> {citizen.dob}</div>
                <div className="flex items-center gap-2 text-white/55"><span>⚧</span> {citizen.gender}</div>
                <div className="flex items-center gap-2 text-white/55"><MapPin size={13} /> {citizen.village}, {citizen.district}</div>
                <div className="flex items-center gap-2 text-white/55"><Heart size={13} /> {citizen.bloodGroup}</div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-white/10 grid grid-cols-3 gap-4 relative z-10">
            <div>
              <div className="text-xs text-white/40 mb-1">Aadhaar (Hashed)</div>
              <div className="font-mono text-sm text-white/70">{citizen.aadhaarHash}</div>
            </div>
            <div>
              <div className="text-xs text-white/40 mb-1">State</div>
              <div className="text-sm">{citizen.state}</div>
            </div>
            <div>
              <div className="text-xs text-white/40 mb-1">Guardian</div>
              <div className="text-sm">{citizen.guardian}</div>
            </div>
          </div>
        </div>

        {/* QR Card */}
        <div className="glass-card p-6 flex flex-col items-center justify-center gap-4">
          <div className="text-xs text-white/40 font-semibold tracking-widest">DIGITAL ID QR CODE</div>
          <div className="p-3 bg-white rounded-2xl shadow-lg">
            <QRCodeSVG value={citizen.id} size={140} />
          </div>
          <div className="text-center">
            <div className="font-mono text-sm font-bold" style={{ color: 'var(--gold)' }}>{citizen.id}</div>
            <div className="text-xs text-white/40 mt-1">Scan for emergency access</div>
          </div>
          <div className="badge badge-emerald">🔒 Offline Verified</div>
        </div>
      </div>

      {/* Module quick-links */}
      <div className="grid-3 mb-6" style={{ gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        {MODULE_CARDS.map(m => (
          <Link key={m.label} href={m.href} className="glass-card p-4 text-center block">
            <div className="text-3xl mb-2">{m.icon}</div>
            <div className="font-semibold text-sm mb-1" style={{ color: m.color }}>{m.label}</div>
            <div className="text-white font-bold mb-0.5">{m.stat}</div>
            <div className="text-xs text-white/35">{m.sub}</div>
          </Link>
        ))}
      </div>

      {/* Life Timeline */}
      <div className="glass-card p-6">
        <h3 className="font-bold text-base mb-5 flex items-center gap-2">
          <span style={{ color: 'var(--saffron)' }}>📅</span> Life Journey Timeline
        </h3>
        <div className="relative">
          {[
            { year: '2001', event: 'Birth Registration', icon: '👶', detail: 'SarvaJeevaID issued at birth', color: 'var(--saffron)' },
            { year: '2006', event: 'School Enrollment', icon: '🏫', detail: 'GPS Rampur, Class 1', color: 'var(--violet)' },
            { year: '2013', event: 'Ayushman Bharat Enrolled', icon: '🏥', detail: 'Health cover of ₹5 Lakh activated', color: 'var(--emerald)' },
            { year: '2019', event: 'PMKVY Certification', icon: '📜', detail: 'IT & ITES Skill Certification', color: 'var(--sky)' },
            { year: '2022', event: 'Employment – First Job', icon: '💼', detail: 'StartupX, Frontend Intern', color: 'var(--gold)' },
            { year: '2023', event: 'PM Scholarship Applied', icon: '🎓', detail: 'Higher education support activated', color: '#A78BFA' },
          ].map((item, i, arr) => (
            <div key={item.year} className="timeline-item">
              <div className="timeline-dot" style={{ borderColor: item.color }} />
              {i !== arr.length - 1 && <div className="absolute left-[7px] top-5 bottom-0 w-px" style={{ background: 'rgba(255,255,255,0.08)' }} />}
              <div className="flex items-start gap-3">
                <div className="text-xl mt-0.5">{item.icon}</div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{item.event}</span>
                    <span className="badge text-xs px-2 py-0.5" style={{ background: `${item.color}18`, color: item.color }}>{item.year}</span>
                  </div>
                  <div className="text-xs text-white/45 mt-0.5">{item.detail}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
