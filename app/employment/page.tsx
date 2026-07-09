'use client'
import { MOCK_EMPLOYMENT } from '@/lib/mock-data'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts'
import { CheckCircle, ExternalLink, Download, TrendingUp, Star } from 'lucide-react'

const DESIRED_SKILLS = [
  { name: 'JavaScript', level: 90 },
  { name: 'React.js', level: 88 },
  { name: 'Node.js', level: 80 },
  { name: 'SQL', level: 75 },
  { name: 'Python', level: 70 },
  { name: 'Communication', level: 85 },
]

const radarData = MOCK_EMPLOYMENT.skills.map((s, i) => ({
  skill: s.name,
  current: s.level,
  desired: DESIRED_SKILLS[i]?.level ?? 80,
}))

export default function EmploymentPage() {
  const emp = MOCK_EMPLOYMENT

  return (
    <div className="animate-slide-in">
      <div className="page-header flex items-start justify-between">
        <div>
          <h1>Employment Profile</h1>
          <p>{emp.name} · SJ-2001-A3K9P · {emp.experienceYears} years experience</p>
        </div>
        <button className="btn-primary"><Download size={15} />Download Verified Resume</button>
      </div>

      {/* Hero */}
      <div className="glass-card p-6 mb-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
            style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.3), rgba(124,58,237,0.3))' }}>💼</div>
          <div>
            <h2 className="text-xl font-black">{emp.currentRole}</h2>
            <div className="text-white/55 text-sm">{emp.currentEmployer}</div>
            <div className="flex gap-2 mt-2">
              <span className="badge badge-emerald">✓ Verified</span>
              <span className="badge badge-sky">{emp.experienceYears} Yrs Exp</span>
            </div>
          </div>
          <div className="ml-auto text-right hidden md:block">
            <div className="text-xs text-white/40 mb-1">SarvaJeevaID</div>
            <div className="font-mono font-bold" style={{ color: 'var(--gold)' }}>SJ-2001-A3K9P</div>
          </div>
        </div>
      </div>

      <div className="grid-2 mb-6" style={{ gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Skills */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-base mb-4 flex items-center gap-2">
            <Star size={15} style={{ color: 'var(--gold)' }} />Skills & Proficiency
          </h3>
          <div className="space-y-3">
            {emp.skills.map(skill => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white/75">{skill.name}</span>
                  <span className="font-bold" style={{ color: skill.level >= 75 ? 'var(--emerald)' : 'var(--gold)' }}>{skill.level}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${skill.level}%`, background: skill.level >= 75 ? 'linear-gradient(90deg, var(--emerald), #00A07A)' : 'linear-gradient(90deg, var(--gold), var(--saffron))' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill gap radar */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-base mb-1">Skill Gap Analysis</h3>
          <p className="text-xs text-white/40 mb-3">Current vs. Target for Full-Stack Developer</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.45)' }} />
              <PolarRadiusAxis angle={90} domain={[0,100]} tick={{ fontSize: 8, fill: 'rgba(255,255,255,0.25)' }} />
              <Radar name="Current" dataKey="current" stroke="#FF6B35" fill="rgba(255,107,53,0.15)" strokeWidth={2} />
              <Radar name="Required" dataKey="desired" stroke="#00C896" fill="rgba(0,200,150,0.08)" strokeWidth={1.5} strokeDasharray="4 2" />
            </RadarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 justify-center mt-1">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full" style={{ background: 'var(--saffron)' }} /><span className="text-xs text-white/45">Current</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full" style={{ background: 'var(--emerald)' }} /><span className="text-xs text-white/45">Required</span></div>
          </div>
        </div>
      </div>

      {/* Work History */}
      <div className="glass-card p-6 mb-6">
        <h3 className="font-bold text-base mb-5 flex items-center gap-2">
          <TrendingUp size={15} style={{ color: 'var(--violet)' }} />Work History
        </h3>
        <div className="space-y-3">
          {emp.workHistory.map(w => (
            <div key={w.role} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="w-10 h-10 rounded-xl bg-sky-900/30 flex items-center justify-center text-lg">🏢</div>
              <div className="flex-1">
                <div className="font-semibold text-sm">{w.role}</div>
                <div className="text-xs text-white/45">{w.employer} · {w.from} – {w.to}</div>
              </div>
              {w.verified && <span className="badge badge-emerald"><CheckCircle size={11} /> Verified</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="glass-card p-6 mb-6">
        <h3 className="font-bold text-base mb-4">Certifications</h3>
        <div className="grid-3">
          {emp.certifications.map(cert => (
            <div key={cert.name} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${cert.verified ? 'rgba(0,200,150,0.2)' : 'rgba(255,255,255,0.06)'}` }}>
              <div className="text-2xl mb-2">📜</div>
              <div className="font-semibold text-sm mb-0.5">{cert.name}</div>
              <div className="text-xs text-white/45 mb-2">{cert.issuer} · {cert.date}</div>
              {cert.verified ? <span className="badge badge-emerald text-xs">✓ Verified</span> : <span className="badge badge-warning text-xs">Pending</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Job Matches */}
      <div className="glass-card p-6">
        <h3 className="font-bold text-base mb-4 flex items-center gap-2">
          🎯 AI Job Recommendations
          <span className="badge badge-violet text-xs">Skill Matched</span>
        </h3>
        <div className="space-y-3">
          {emp.jobMatches.map(job => (
            <div key={job.title} className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="w-10 h-10 rounded-xl bg-violet-900/30 flex items-center justify-center text-lg">🏢</div>
              <div className="flex-1">
                <div className="font-semibold text-sm">{job.title}</div>
                <div className="text-xs text-white/45">{job.company} · {job.location} · {job.type}</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-black" style={{ color: job.match >= 85 ? 'var(--emerald)' : 'var(--gold)' }}>{job.match}%</div>
                <div className="text-xs text-white/35">match</div>
              </div>
              <button className="btn-secondary text-xs py-1.5 px-3"><ExternalLink size={12} />Apply</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
