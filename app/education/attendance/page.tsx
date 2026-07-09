'use client'
import { useState } from 'react'
import { MOCK_STUDENTS } from '@/lib/mock-data'
import { Check, Clock, X, Calendar, Users, Download } from 'lucide-react'

type Status = 'P' | 'A' | 'L' | null

export default function AttendancePage() {
  const today = new Date().toISOString().split('T')[0]
  const [date, setDate] = useState(today)
  const [attendance, setAttendance] = useState<Record<string, Status>>({})
  const [saved, setSaved] = useState(false)

  function mark(id: string, status: Status) {
    setAttendance(a => ({ ...a, [id]: status }))
    setSaved(false)
  }

  function markAll(status: 'P' | 'A') {
    const all: Record<string, Status> = {}
    MOCK_STUDENTS.forEach(s => { all[s.id] = status })
    setAttendance(all)
    setSaved(false)
  }

  function save() {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const total = MOCK_STUDENTS.length
  const present = Object.values(attendance).filter(v => v === 'P').length
  const absent = Object.values(attendance).filter(v => v === 'A').length
  const late = Object.values(attendance).filter(v => v === 'L').length
  const unmarked = total - Object.values(attendance).filter(Boolean).length

  return (
    <div className="animate-slide-in">
      <div className="page-header flex items-start justify-between">
        <div>
          <h1>Attendance Tracking</h1>
          <p>GPS Koilwar · Class 6-A · Teacher View</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary" onClick={() => markAll('P')}>✓ Mark All Present</button>
          <button className="btn-primary" onClick={save}>{saved ? '✔ Saved!' : 'Save Attendance'}</button>
        </div>
      </div>

      {/* Date & Summary */}
      <div className="grid-4 mb-6">
        <div className="stat-card flex items-center gap-3">
          <Calendar size={18} style={{ color: 'var(--saffron)' }} />
          <div>
            <div className="text-xs text-white/45 mb-1">Date</div>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="input-field text-sm py-1 px-2 h-auto" />
          </div>
        </div>
        {[
          { label: 'Present', count: present, color: 'var(--emerald)' },
          { label: 'Absent', count: absent, color: '#EF4444' },
          { label: 'Late', count: late, color: 'var(--gold)' },
        ].map(s => (
          <div key={s.label} className="stat-card text-center">
            <div className="text-3xl font-black" style={{ color: s.color }}>{s.count}</div>
            <div className="text-xs text-white/45 mt-1">{s.label} / {total}</div>
          </div>
        ))}
      </div>

      {/* Student list */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold flex items-center gap-2"><Users size={16} style={{ color: 'var(--violet)' }} />Students · {total} enrolled</h3>
          <span className="text-xs text-white/40">{unmarked} unmarked</span>
        </div>
        <div className="space-y-2">
          {MOCK_STUDENTS.map((student, i) => {
            const status = attendance[student.id]
            return (
              <div key={student.id} className="flex items-center gap-4 p-3 rounded-xl transition-colors" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                {/* Roll no */}
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-sm font-bold text-white/50">
                  {student.rollNo}
                </div>
                {/* Name */}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{student.name}</div>
                  <div className="text-xs text-white/35 font-mono">{student.id}</div>
                </div>
                {/* Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => mark(student.id, 'P')}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{
                      background: status === 'P' ? 'rgba(0,200,150,0.25)' : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${status === 'P' ? 'rgba(0,200,150,0.5)' : 'rgba(255,255,255,0.08)'}`,
                      color: status === 'P' ? 'var(--emerald)' : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    <Check size={12} />P
                  </button>
                  <button
                    onClick={() => mark(student.id, 'A')}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{
                      background: status === 'A' ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${status === 'A' ? 'rgba(239,68,68,0.4)' : 'rgba(255,255,255,0.08)'}`,
                      color: status === 'A' ? '#FCA5A5' : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    <X size={12} />A
                  </button>
                  <button
                    onClick={() => mark(student.id, 'L')}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{
                      background: status === 'L' ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${status === 'L' ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.08)'}`,
                      color: status === 'L' ? 'var(--gold)' : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    <Clock size={12} />L
                  </button>
                </div>
                {/* Status pill */}
                <div className="w-20 text-center">
                  {status ? (
                    <span className={`badge text-xs ${status === 'P' ? 'badge-emerald' : status === 'A' ? 'badge-danger' : 'badge-gold'}`}>
                      {status === 'P' ? 'Present' : status === 'A' ? 'Absent' : 'Late'}
                    </span>
                  ) : <span className="text-xs text-white/25">—</span>}
                </div>
              </div>
            )
          })}
        </div>

        {/* Auto-flag notice */}
        {absent >= 1 && (
          <div className="alert-warning mt-5">
            <div className="font-semibold text-orange-300 text-sm mb-1">⚠️ Dropout Risk Trigger</div>
            <div className="text-xs text-white/55">
              {absent} student(s) marked absent today. System will auto-flag students with 3+ consecutive absences to the Dropout Alert Dashboard and notify the assigned Welfare Officer.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
