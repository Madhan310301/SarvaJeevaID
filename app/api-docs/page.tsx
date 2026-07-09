'use client'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const ENDPOINTS = [
  {
    module: 'Authentication', color: 'var(--saffron)', icon: '🔐',
    apis: [
      { method: 'POST', path: '/auth/register', desc: 'Register a new citizen or official', body: '{ name, dob, aadhaarHash, role }', response: '{ sarvaJeevaId, token }' },
      { method: 'POST', path: '/auth/login', desc: 'Authenticate with credentials', body: '{ sarvaJeevaId, password }', response: '{ token, refreshToken, role }' },
      { method: 'POST', path: '/auth/refresh', desc: 'Refresh JWT access token', body: '{ refreshToken }', response: '{ token }' },
    ]
  },
  {
    module: 'Identity', color: 'var(--gold)', icon: '🪪',
    apis: [
      { method: 'GET', path: '/identity/{sarvaId}', desc: 'Get full citizen profile', body: null, response: '{ citizen, linkedModules }' },
      { method: 'POST', path: '/identity/verify', desc: 'Verify identity via Aadhaar KYC', body: '{ sarvaId, aadhaarHash }', response: '{ verified, timestamp }' },
      { method: 'GET', path: '/identity/qr/{sarvaId}', desc: 'Generate QR code for smart card', body: null, response: '{ qrData, emergencyPayload }' },
    ]
  },
  {
    module: 'Healthcare', color: 'var(--emerald)', icon: '❤️',
    apis: [
      { method: 'GET', path: '/health/{sarvaId}', desc: 'Get health profile summary', body: null, response: '{ bloodGroup, allergies, records[] }' },
      { method: 'POST', path: '/health/record', desc: 'Upload a health record', body: '{ sarvaId, type, diagnosis, file? }', response: '{ recordId, status }' },
      { method: 'GET', path: '/health/history/{sarvaId}', desc: 'Get complete medical history', body: null, response: '{ timeline[] }' },
    ]
  },
  {
    module: 'Education', color: 'var(--violet)', icon: '📚',
    apis: [
      { method: 'POST', path: '/education/attendance', desc: 'Submit daily attendance', body: '{ studentId, date, status }', response: '{ recorded, dropoutFlagTriggered? }' },
      { method: 'GET', path: '/education/attendance/{studentId}', desc: 'Get attendance records', body: null, response: '{ records[], attendanceRate }' },
      { method: 'GET', path: '/education/academic-progress/{studentId}', desc: 'Get academic progress data', body: null, response: '{ subjects[], charts[], dropoutRisk }' },
      { method: 'POST', path: '/education/flag-student', desc: 'Manually flag at-risk student', body: '{ studentId, reason, officerId }', response: '{ alertId, notified }' },
    ]
  },
  {
    module: 'Employment', color: 'var(--sky)', icon: '💼',
    apis: [
      { method: 'GET', path: '/employment/{sarvaId}', desc: 'Get employment profile', body: null, response: '{ skills[], certifications[], workHistory[] }' },
      { method: 'POST', path: '/employment/skills', desc: 'Add or update skills', body: '{ sarvaId, skill, level }', response: '{ updated }' },
      { method: 'GET', path: '/employment/job-matches/{sarvaId}', desc: 'AI job recommendations based on skills', body: null, response: '{ matches[], topMatch }' },
    ]
  },
  {
    module: 'Consent', color: '#A78BFA', icon: '🔏',
    apis: [
      { method: 'POST', path: '/consent/grant', desc: 'Grant data access to a third party', body: '{ sarvaId, grantedTo, dataType, purpose, expiry }', response: '{ consentId }' },
      { method: 'POST', path: '/consent/revoke', desc: 'Revoke existing consent', body: '{ consentId, sarvaId }', response: '{ revoked, timestamp }' },
      { method: 'GET', path: '/consent/history/{sarvaId}', desc: 'Get full consent and audit log', body: null, response: '{ consents[], auditLog[] }' },
    ]
  },
]

const METHOD_COLORS: Record<string, string> = {
  GET: '#00C896',
  POST: '#FF6B35',
  PUT: '#F59E0B',
  DELETE: '#EF4444',
}

export default function ApiDocsPage() {
  const [openModule, setOpenModule] = useState<string | null>('Authentication')
  const [openApi, setOpenApi] = useState<string | null>(null)

  return (
    <div className="animate-slide-in">
      <div className="page-header">
        <h1>API Documentation</h1>
        <p>SarvaJeevaID REST API · v2.4 · Base URL: https://api.sarvajeevaId.gov.in/v2</p>
      </div>

      <div className="alert-info mb-6">
        <div className="font-semibold text-sky-300 text-sm mb-1">🔒 Authentication</div>
        <div className="text-xs text-white/55">All endpoints (except /auth/*) require a valid JWT token in the header: <code className="bg-white/10 px-2 py-0.5 rounded font-mono">Authorization: Bearer &lt;token&gt;</code></div>
      </div>

      <div className="space-y-4">
        {ENDPOINTS.map(mod => {
          const isOpen = openModule === mod.module
          return (
            <div key={mod.module} className="glass-card overflow-hidden">
              <button
                className="w-full flex items-center gap-3 p-5 text-left"
                onClick={() => setOpenModule(isOpen ? null : mod.module)}
              >
                <span className="text-2xl">{mod.icon}</span>
                <span className="font-bold text-base" style={{ color: mod.color }}>{mod.module} APIs</span>
                <span className="text-xs text-white/35 ml-1">{mod.apis.length} endpoints</span>
                <ChevronDown size={16} className={`ml-auto text-white/35 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 space-y-3 border-t border-white/06">
                  {mod.apis.map(api => {
                    const key = `${mod.module}-${api.path}`
                    const isApiOpen = openApi === key
                    return (
                      <div key={api.path} className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <button
                          className="w-full flex items-center gap-3 p-4 text-left"
                          onClick={() => setOpenApi(isApiOpen ? null : key)}
                        >
                          <span className="font-mono text-xs font-black px-2 py-1 rounded-md w-12 text-center flex-shrink-0" style={{
                            background: `${METHOD_COLORS[api.method]}22`, color: METHOD_COLORS[api.method]
                          }}>
                            {api.method}
                          </span>
                          <span className="font-mono text-sm text-white/80">{api.path}</span>
                          <span className="text-xs text-white/35 ml-2 hidden md:block">{api.desc}</span>
                          <ChevronDown size={13} className={`ml-auto text-white/25 transition-transform flex-shrink-0 ${isApiOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isApiOpen && (
                          <div className="px-4 pb-4 space-y-3 border-t border-white/06 pt-3">
                            <div className="text-sm text-white/55">{api.desc}</div>
                            {api.body && (
                              <div>
                                <div className="text-xs text-white/35 font-semibold mb-1">REQUEST BODY</div>
                                <pre className="text-xs text-emerald-300 bg-black/20 rounded-lg p-3 font-mono overflow-x-auto">{api.body}</pre>
                              </div>
                            )}
                            <div>
                              <div className="text-xs text-white/35 font-semibold mb-1">RESPONSE</div>
                              <pre className="text-xs text-sky-300 bg-black/20 rounded-lg p-3 font-mono overflow-x-auto">{api.response}</pre>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
