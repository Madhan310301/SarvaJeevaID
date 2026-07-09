'use client'
import { MOCK_ACADEMIC_PROGRESS, MOCK_CITIZENS } from '@/lib/mock-data'
import {
  LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, ResponsiveContainer, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, AreaChart, Area
} from 'recharts'
import { TrendingUp, AlertTriangle, BookOpen, Brain, Calendar } from 'lucide-react'
import { useState } from 'react'

const ATTENDANCE_MONTHS = ['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar']

// Generate attendance heatmap data
function genAttendance() {
  const data: Record<string, string[]> = {}
  ATTENDANCE_MONTHS.forEach(m => {
    const days = []
    for (let d = 1; d <= 26; d++) {
      const r = Math.random()
      if (d % 7 === 0 || (d+1) % 7 === 0) days.push('H')
      else if (r < 0.06) days.push('A')
      else if (r < 0.1) days.push('L')
      else days.push('P')
    }
    data[m] = days
  })
  return data
}
const ATTENDANCE_DATA = genAttendance()

const RADAR_DATA = [
  { subject: 'Mathematics', score: 90 },
  { subject: 'Science', score: 86 },
  { subject: 'English', score: 84 },
  { subject: 'Hindi', score: 92 },
  { subject: 'Social Sci.', score: 88 },
  { subject: 'Computer', score: 78 },
]

const CUSTOM_TOOLTIP = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card px-3 py-2 text-xs">
        <div className="font-semibold mb-1 text-white/70">{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} style={{ color: p.color }}>{p.name}: {p.value}%</div>
        ))}
      </div>
    )
  }
  return null
}

export default function AcademicProgressPage({ params }: { params: { studentId: string } }) {
  const [activeSubject, setActiveSubject] = useState<string | null>(null)
  const citizen = MOCK_CITIZENS[1]

  const avgScore = MOCK_ACADEMIC_PROGRESS[MOCK_ACADEMIC_PROGRESS.length - 1].avg
  const riskScore = 100 - avgScore  // low avg → higher risk

  return (
    <div className="animate-slide-in">
      <div className="page-header">
        <h1>Academic Progress Dashboard</h1>
        <p>Student: {citizen.name} · {params.studentId} · School: GPS Koilwar • Grade 6</p>
      </div>

      {/* Summary stats */}
      <div className="grid-4 mb-6">
        {[
          { label: 'Current Average', value: `${avgScore.toFixed(1)}%`, icon: TrendingUp, color: 'var(--emerald)', bg: 'rgba(0,200,150,0.12)' },
          { label: 'Attendance Rate', value: '92.4%', icon: Calendar, color: 'var(--sky)', bg: 'rgba(14,165,233,0.12)' },
          { label: 'Dropout Risk', value: riskScore < 20 ? 'Low' : riskScore < 35 ? 'Medium' : 'High', icon: AlertTriangle, color: riskScore < 20 ? 'var(--emerald)' : 'var(--gold)', bg: riskScore < 20 ? 'rgba(0,200,150,0.12)' : 'rgba(245,158,11,0.12)' },
          { label: 'Subjects Tracked', value: '6', icon: BookOpen, color: 'var(--violet)', bg: 'rgba(124,58,237,0.12)' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: s.bg }}>
                <s.icon size={16} style={{ color: s.color }} />
              </div>
              <span className="text-xs text-white/45">{s.label}</span>
            </div>
            <div className="text-2xl font-black" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid-2 mb-6" style={{ gridTemplateColumns: '3fr 2fr', gap: 20 }}>
        {/* Grade Progression Line Chart */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-base mb-1 flex items-center gap-2">
            <TrendingUp size={16} style={{ color: 'var(--saffron)' }} />
            Grade Progression Over Years
          </h3>
          <p className="text-xs text-white/40 mb-4">Subject-wise performance across all semesters</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={MOCK_ACADEMIC_PROGRESS}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="semester" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} />
              <Tooltip content={<CUSTOM_TOOLTIP />} />
              <Legend wrapperStyle={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }} />
              <Line type="monotone" dataKey="math" stroke="#FF6B35" strokeWidth={2} dot={{ fill: '#FF6B35', r: 4 }} name="Math" />
              <Line type="monotone" dataKey="science" stroke="#00C896" strokeWidth={2} dot={{ fill: '#00C896', r: 4 }} name="Science" />
              <Line type="monotone" dataKey="english" stroke="#0EA5E9" strokeWidth={2} dot={{ fill: '#0EA5E9', r: 4 }} name="English" />
              <Line type="monotone" dataKey="hindi" stroke="#A78BFA" strokeWidth={2} dot={{ fill: '#A78BFA', r: 4 }} name="Hindi" />
              <Line type="monotone" dataKey="avg" stroke="#F59E0B" strokeWidth={2.5} strokeDasharray="5 3" dot={false} name="Average" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Radar chart */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-base mb-1">Subject Strength Radar</h3>
          <p className="text-xs text-white/40 mb-4">Current semester performance</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke="rgba(255,255,255,0.12)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.5)' }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.3)' }} />
              <Radar name="Score" dataKey="score" stroke="#FF6B35" fill="rgba(255,107,53,0.15)" strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Average Trend Area Chart */}
      <div className="glass-card p-6 mb-6">
        <h3 className="font-bold text-base mb-4 flex items-center gap-2">
          <Brain size={16} style={{ color: 'var(--violet)' }} />
          Overall Average Trend · Academic Growth
        </h3>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={MOCK_ACADEMIC_PROGRESS}>
            <defs>
              <linearGradient id="avgGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(124,58,237,0.4)" />
                <stop offset="100%" stopColor="rgba(124,58,237,0)" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="semester" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} />
            <YAxis domain={[70, 95]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} />
            <Tooltip content={<CUSTOM_TOOLTIP />} />
            <Area type="monotone" dataKey="avg" stroke="#7C3AED" fill="url(#avgGrad)" strokeWidth={2.5} name="Overall Avg %" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Attendance Heatmap */}
      <div className="glass-card p-6 mb-6">
        <h3 className="font-bold text-base mb-4 flex items-center gap-2">
          <Calendar size={16} style={{ color: 'var(--sky)' }} />
          Attendance Heatmap · Academic Year 2024–25
        </h3>
        <div className="flex gap-4 mb-3">
          {[['P', 'var(--emerald)', 'Present'], ['A', '#EF4444', 'Absent'], ['L', 'var(--gold)', 'Late'], ['H', 'rgba(255,255,255,0.15)', 'Holiday']].map(([code, color, label]) => (
            <div key={code as string} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm" style={{ background: color as string }} />
              <span className="text-xs text-white/45">{label}</span>
            </div>
          ))}
        </div>
        <div className="overflow-x-auto">
          <div className="flex gap-3 min-w-max">
            {ATTENDANCE_MONTHS.map(month => (
              <div key={month}>
                <div className="text-xs text-white/40 mb-2 font-semibold">{month}</div>
                <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
                  {ATTENDANCE_DATA[month].slice(0, 25).map((status, i) => (
                    <div key={i} className="w-4 h-4 rounded-sm tooltip" title={`Day ${i+1}: ${status === 'P' ? 'Present' : status === 'A' ? 'Absent' : status === 'L' ? 'Late' : 'Holiday'}`}
                      style={{
                        background: status === 'P' ? 'rgba(0,200,150,0.7)' : status === 'A' ? 'rgba(239,68,68,0.7)' : status === 'L' ? 'rgba(245,158,11,0.7)' : 'rgba(255,255,255,0.1)'
                      }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subject performance table + teacher feedback */}
      <div className="grid-2" style={{ gap: 20 }}>
        <div className="glass-card p-6">
          <h3 className="font-bold text-base mb-4">Current Term – Subject Scores</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Subject</th><th>Score</th><th>Grade</th><th>Teacher</th>
              </tr>
            </thead>
            <tbody>
              {[
                { sub: 'Mathematics', score: 90, grade: 'A+', teacher: 'Mr. Suresh Kumar' },
                { sub: 'Science', score: 86, grade: 'A', teacher: 'Ms. Priya Sharma' },
                { sub: 'English', score: 84, grade: 'A', teacher: 'Mr. Rajan D.' },
                { sub: 'Hindi', score: 92, grade: 'A+', teacher: 'Ms. Anita Verma' },
                { sub: 'Social Sci.', score: 88, grade: 'A', teacher: 'Mr. Mohan Das' },
                { sub: 'Computer', score: 78, grade: 'B+', teacher: 'Ms. Kavita Joshi' },
              ].map(row => (
                <tr key={row.sub}>
                  <td>{row.sub}</td>
                  <td>
                    <span className="font-bold" style={{ color: row.score >= 85 ? 'var(--emerald)' : row.score >= 70 ? 'var(--gold)' : '#EF4444' }}>{row.score}%</span>
                  </td>
                  <td><span className="badge badge-emerald">{row.grade}</span></td>
                  <td className="text-white/55 text-xs">{row.teacher}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="glass-card p-5">
          <h3 className="font-bold text-base mb-4 flex items-center gap-2">
            <Brain size={15} style={{ color: 'var(--violet)' }} />
            Teacher Feedback & Notes
          </h3>
          <div className="space-y-3">
            {[
              { teacher: 'Mr. Suresh Kumar', subject: 'Maths', note: 'Excellent problem-solving skills. Participates actively.' },
              { teacher: 'Ms. Priya Sharma', subject: 'Science', note: 'Good understanding of concepts. Lab work is outstanding.' },
              { teacher: 'Mr. Rajan D.', subject: 'English', note: 'Needs improvement in essay writing. Grammar is improving.' },
              { teacher: 'Counsellor', subject: 'Wellbeing', note: 'Student is socially well-adjusted. No concerns flagged.' },
            ].map(fb => (
              <div key={fb.teacher} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold">{fb.teacher}</span>
                  <span className="badge badge-violet text-xs">{fb.subject}</span>
                </div>
                <p className="text-xs text-white/55 leading-relaxed">{fb.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
