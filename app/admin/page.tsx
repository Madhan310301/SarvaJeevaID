'use client'
import {
  MOCK_ADMIN_STATS, MONTHLY_DROPOUT_DATA, LITERACY_DATA,
  HEALTH_USAGE_BY_REGION, EMPLOYMENT_BY_SECTOR
} from '@/lib/mock-data'
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { TrendingUp, Users, Heart, GraduationCap, Briefcase, AlertTriangle } from 'lucide-react'

const PIE_COLORS = ['#FF6B35', '#00C896', '#7C3AED', '#0EA5E9', '#F59E0B']

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) return (
    <div className="glass-card px-3 py-2 text-xs">
      <div className="font-semibold mb-1 text-white/80">{label}</div>
      {payload.map((p: any) => <div key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</div>)}
    </div>
  )
  return null
}

const kpis = [
  { label: 'Total Citizens', value: (MOCK_ADMIN_STATS.totalCitizens / 1e6).toFixed(2) + 'M', icon: Users, color: 'var(--saffron)', bg: 'rgba(255,107,53,0.12)', suffix: 'Registered' },
  { label: 'Health Profiles', value: (MOCK_ADMIN_STATS.activeHealthProfiles / 1e6).toFixed(2) + 'M', icon: Heart, color: 'var(--emerald)', bg: 'rgba(0,200,150,0.12)', suffix: 'Active' },
  { label: 'Students Enrolled', value: (MOCK_ADMIN_STATS.enrolledStudents / 1e5).toFixed(1) + 'L', icon: GraduationCap, color: 'var(--violet)', bg: 'rgba(124,58,237,0.12)', suffix: 'In System' },
  { label: 'Employment Rate', value: MOCK_ADMIN_STATS.employmentRate + '%', icon: Briefcase, color: 'var(--sky)', bg: 'rgba(14,165,233,0.12)', suffix: 'Nationwide' },
  { label: 'Dropout Alerts', value: MOCK_ADMIN_STATS.dropoutAlerts.toLocaleString(), icon: AlertTriangle, color: '#EF4444', bg: 'rgba(239,68,68,0.12)', suffix: `${MOCK_ADMIN_STATS.resolvedAlerts} resolved` },
  { label: 'Welfare Active', value: (MOCK_ADMIN_STATS.welfareActive / 1e5).toFixed(1) + 'L', icon: TrendingUp, color: 'var(--gold)', bg: 'rgba(245,158,11,0.12)', suffix: 'Beneficiaries' },
]

export default function AdminPage() {
  return (
    <div className="animate-slide-in">
      <div className="page-header flex items-start justify-between">
        <div>
          <h1>National Analytics Dashboard</h1>
          <p>Real-time insights for policymakers · {MOCK_ADMIN_STATS.statesCovered} States · Last updated: Today</p>
        </div>
        <div className="flex gap-3">
          <select className="input-field text-sm w-40">
            <option>All States</option>
            <option>Uttar Pradesh</option>
            <option>Bihar</option>
            <option>Maharashtra</option>
          </select>
          <button className="btn-primary">Export Report</button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="mb-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
        {kpis.map(kpi => (
          <div key={kpi.label} className="stat-card">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: kpi.bg }}>
              <kpi.icon size={16} style={{ color: kpi.color }} />
            </div>
            <div className="text-2xl font-black" style={{ color: kpi.color }}>{kpi.value}</div>
            <div className="text-xs text-white/45 mt-0.5">{kpi.label}</div>
            <div className="text-xs text-white/25 mt-0.5">{kpi.suffix}</div>
          </div>
        ))}
      </div>

      <div className="grid-2 mb-5" style={{ gap: 20 }}>
        {/* Dropout Trends */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-base mb-1 flex items-center gap-2">
            <AlertTriangle size={15} style={{ color: '#EF4444' }} /> Monthly Dropout Alerts
          </h3>
          <p className="text-xs text-white/40 mb-4">Alerts raised vs. resolved per month</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MONTHLY_DROPOUT_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} />
              <YAxis tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }} />
              <Bar dataKey="alerts" name="Alerts Raised" fill="#EF4444" opacity={0.8} radius={[4,4,0,0]} />
              <Bar dataKey="resolved" name="Resolved" fill="#00C896" opacity={0.8} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Literacy trend */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-base mb-1 flex items-center gap-2">
            <GraduationCap size={15} style={{ color: 'var(--violet)' }} /> Literacy Rate Improvement
          </h3>
          <p className="text-xs text-white/40 mb-4">National literacy % over years</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={LITERACY_DATA}>
              <defs>
                <linearGradient id="litGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(124,58,237,0.5)" />
                  <stop offset="100%" stopColor="rgba(124,58,237,0)" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="year" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} />
              <YAxis domain={[70, 88]} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="rate" name="Literacy %" stroke="#7C3AED" fill="url(#litGrad)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-2 mb-5" style={{ gap: 20 }}>
        {/* Health usage pie */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-base mb-1 flex items-center gap-2">
            <Heart size={15} style={{ color: 'var(--emerald)' }} /> Healthcare Usage by Region
          </h3>
          <p className="text-xs text-white/40 mb-4">Distribution of health service usage</p>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="60%" height={200}>
              <PieChart>
                <Pie data={HEALTH_USAGE_BY_REGION} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} innerRadius={45} paddingAngle={3}>
                  {HEALTH_USAGE_BY_REGION.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {HEALTH_USAGE_BY_REGION.map((r, i) => (
                <div key={r.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-xs text-white/65">{r.name}</span>
                  <span className="text-xs font-bold ml-auto" style={{ color: PIE_COLORS[i] }}>{r.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Employment by sector */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-base mb-1 flex items-center gap-2">
            <Briefcase size={15} style={{ color: 'var(--sky)' }} /> Employment by Sector
          </h3>
          <p className="text-xs text-white/40 mb-4">Number of verified employed citizens</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={EMPLOYMENT_BY_SECTOR} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis type="number" tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.35)' }} />
              <YAxis dataKey="sector" type="category" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.5)' }} width={90} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Citizens" radius={[0,4,4,0]}
                fill="url(#barGrad)">
                {EMPLOYMENT_BY_SECTOR.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} opacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary insight */}
      <div className="glass-card p-6">
        <h3 className="font-bold text-base mb-4 flex items-center gap-2">🔍 Key Insights</h3>
        <div className="grid-3" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            { icon: '📉', title: 'Dropout Resolution', stat: '79.1%', desc: 'of alerts resolved within 30 days, up 12% YoY', color: 'var(--emerald)' },
            { icon: '📈', title: 'Literacy Growth', stat: '+7.9%', desc: 'improvement in national literacy since 2019', color: 'var(--violet)' },
            { icon: '💊', title: 'Healthcare Reach', stat: '62.3%', desc: 'of registered citizens have active health profiles', color: 'var(--sky)' },
          ].map(ins => (
            <div key={ins.title} className="p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-2xl mb-2">{ins.icon}</div>
              <div className="text-xl font-black mb-0.5" style={{ color: ins.color }}>{ins.stat}</div>
              <div className="font-semibold text-sm mb-1">{ins.title}</div>
              <div className="text-xs text-white/40 leading-relaxed">{ins.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
