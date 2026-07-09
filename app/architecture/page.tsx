export default function ArchitecturePage() {
  const layers = [
    {
      label: 'CLIENT LAYER',
      color: 'var(--saffron)',
      bg: 'rgba(255,107,53,0.08)',
      border: 'rgba(255,107,53,0.25)',
      components: [
        { name: 'React / Next.js 14', icon: '⚛️', desc: 'App Router, SSR, Offline-first' },
        { name: 'Service Workers', icon: '📡', desc: 'IndexedDB, Background sync' },
        { name: 'Mobile PWA', icon: '📱', desc: 'Works on 2G/3G rural networks' },
      ]
    },
    {
      label: 'API GATEWAY',
      color: 'var(--gold)',
      bg: 'rgba(245,158,11,0.08)',
      border: 'rgba(245,158,11,0.25)',
      components: [
        { name: 'Kong API Gateway', icon: '🔀', desc: 'Rate limiting, Auth, Load balancing' },
        { name: 'JWT / OAuth 2.0', icon: '🔐', desc: 'Role-based access tokens' },
        { name: 'HTTPS / TLS 1.3', icon: '🔒', desc: 'End-to-end encryption' },
      ]
    },
    {
      label: 'MICROSERVICES LAYER',
      color: 'var(--emerald)',
      bg: 'rgba(0,200,150,0.08)',
      border: 'rgba(0,200,150,0.25)',
      components: [
        { name: 'Identity Service', icon: '🪪', desc: 'Node.js · SarvaJeevaID registry' },
        { name: 'Health Service', icon: '❤️', desc: 'Node.js · Medical records, FHIR' },
        { name: 'Education Service', icon: '📚', desc: 'Node.js · Attendance, Progress' },
        { name: 'Employment Service', icon: '💼', desc: 'Node.js · Skills, Jobs API' },
        { name: 'Welfare Service', icon: '🤝', desc: 'Python · Eligibility ML engine' },
        { name: 'Consent Service', icon: '🔏', desc: 'Node.js · Audit, DPDP compliance' },
        { name: 'Notification Service', icon: '🔔', desc: 'Node.js · SMS/WhatsApp/Push' },
        { name: 'Analytics Service', icon: '📊', desc: 'Python · Dropout ML, Reports' },
      ]
    },
    {
      label: 'DATA LAYER',
      color: 'var(--violet)',
      bg: 'rgba(124,58,237,0.08)',
      border: 'rgba(124,58,237,0.25)',
      components: [
        { name: 'PostgreSQL', icon: '🐘', desc: 'Primary relational DB · 14 models' },
        { name: 'Redis Cache', icon: '⚡', desc: 'Session cache, frequent lookups' },
        { name: 'MinIO / S3', icon: '🗂️', desc: 'Medical docs, scans, images' },
        { name: 'Elasticsearch', icon: '🔍', desc: 'Citizen search & analytics index' },
      ]
    },
    {
      label: 'INFRASTRUCTURE',
      color: 'var(--sky)',
      bg: 'rgba(14,165,233,0.08)',
      border: 'rgba(14,165,233,0.25)',
      components: [
        { name: 'Kubernetes (EKS)', icon: '☸️', desc: 'Container orchestration, auto-scale' },
        { name: 'CI/CD – GitHub Actions', icon: '🔄', desc: 'Automated deploy pipelines' },
        { name: 'NIC Cloud', icon: '🇮🇳', desc: 'Government cloud infrastructure' },
        { name: 'Prometheus + Grafana', icon: '📈', desc: 'Monitoring, alerting, SLA' },
      ]
    },
  ]

  return (
    <div className="animate-slide-in">
      <div className="page-header">
        <h1>System Architecture</h1>
        <p>Cloud-native, microservices-based national digital infrastructure</p>
      </div>

      {/* Flow diagram */}
      <div className="space-y-3 mb-8">
        {layers.map((layer, idx) => (
          <div key={layer.label}>
            <div className="p-5 rounded-2xl" style={{ background: layer.bg, border: `1px solid ${layer.border}` }}>
              <div className="font-bold text-xs tracking-widest mb-4" style={{ color: layer.color }}>
                ⬛ {layer.label}
              </div>
              <div className="flex flex-wrap gap-3">
                {layer.components.map(comp => (
                  <div key={comp.name} className="px-4 py-3 rounded-xl flex-1 min-w-48" style={{ background: 'rgba(10,22,40,0.6)', border: `1px solid ${layer.border}` }}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{comp.icon}</span>
                      <span className="font-semibold text-sm" style={{ color: layer.color }}>{comp.name}</span>
                    </div>
                    <div className="text-xs text-white/45">{comp.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            {idx < layers.length - 1 && (
              <div className="flex justify-center my-2">
                <div className="flex flex-col items-center text-white/25">
                  <div className="w-px h-3" style={{ background: 'rgba(255,255,255,0.15)' }} />
                  <div className="text-lg">↕</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Non-functional requirements */}
      <div className="glass-card p-6">
        <h3 className="font-bold text-base mb-5">Non-Functional Requirements</h3>
        <div className="grid-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[
            { title: 'Availability', stat: '99.99%', desc: 'SLA uptime guarantee with geo-redundancy', icon: '✅', color: 'var(--emerald)' },
            { title: 'Scalability', stat: '1B+', desc: 'Records designed for entire India population', icon: '📈', color: 'var(--sky)' },
            { title: 'Response Time', stat: '<200ms', desc: 'P99 API latency target under load', icon: '⚡', color: 'var(--gold)' },
            { title: 'Data Security', stat: 'AES-256', desc: 'End-to-end encryption · DPDP 2023 compliant', icon: '🔐', color: 'var(--violet)' },
          ].map(r => (
            <div key={r.title} className="p-4 rounded-2xl text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="text-3xl mb-2">{r.icon}</div>
              <div className="text-xl font-black mb-1" style={{ color: r.color }}>{r.stat}</div>
              <div className="font-semibold text-sm mb-1">{r.title}</div>
              <div className="text-xs text-white/40 leading-relaxed">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
