export default function DatabaseSchemaPage() {
  const TABLES = [
    {
      name: 'Citizen', module: 'Identity', color: 'var(--saffron)',
      fields: [
        { name: 'sarva_jeeva_id', type: 'VARCHAR(15)', flags: 'PK' },
        { name: 'full_name', type: 'VARCHAR(100)', flags: 'NOT NULL' },
        { name: 'date_of_birth', type: 'DATE', flags: 'NOT NULL' },
        { name: 'gender', type: 'ENUM', flags: '' },
        { name: 'blood_group', type: 'VARCHAR(5)', flags: '' },
        { name: 'aadhaar_hash', type: 'VARCHAR(64)', flags: 'UNIQUE' },
        { name: 'state_code', type: 'VARCHAR(2)', flags: 'FK→State' },
        { name: 'district', type: 'VARCHAR(60)', flags: '' },
        { name: 'village', type: 'VARCHAR(80)', flags: '' },
        { name: 'guardian_id', type: 'VARCHAR(15)', flags: 'FK→Citizen' },
        { name: 'is_verified', type: 'BOOLEAN', flags: 'DEFAULT false' },
        { name: 'created_at', type: 'TIMESTAMPTZ', flags: 'DEFAULT NOW()' },
      ]
    },
    {
      name: 'HealthProfile', module: 'Healthcare', color: 'var(--emerald)',
      fields: [
        { name: 'id', type: 'UUID', flags: 'PK' },
        { name: 'sarva_jeeva_id', type: 'VARCHAR(15)', flags: 'FK→Citizen' },
        { name: 'blood_group', type: 'VARCHAR(5)', flags: '' },
        { name: 'allergies', type: 'TEXT[]', flags: '' },
        { name: 'chronic_conditions', type: 'TEXT[]', flags: '' },
        { name: 'last_checkup_date', type: 'DATE', flags: '' },
      ]
    },
    {
      name: 'HealthRecord', module: 'Healthcare', color: 'var(--emerald)',
      fields: [
        { name: 'id', type: 'UUID', flags: 'PK' },
        { name: 'sarva_jeeva_id', type: 'VARCHAR(15)', flags: 'FK→Citizen' },
        { name: 'record_type', type: 'ENUM', flags: 'NOT NULL' },
        { name: 'doctor_id', type: 'UUID', flags: 'FK→Doctor' },
        { name: 'diagnosis', type: 'TEXT', flags: '' },
        { name: 'medicines', type: 'TEXT[]', flags: '' },
        { name: 'notes', type: 'TEXT', flags: '' },
        { name: 'file_url', type: 'TEXT', flags: '' },
        { name: 'is_authorized', type: 'BOOLEAN', flags: '' },
        { name: 'record_date', type: 'DATE', flags: 'NOT NULL' },
      ]
    },
    {
      name: 'StudentProfile', module: 'Education', color: 'var(--violet)',
      fields: [
        { name: 'id', type: 'UUID', flags: 'PK' },
        { name: 'sarva_jeeva_id', type: 'VARCHAR(15)', flags: 'FK→Citizen' },
        { name: 'school_code', type: 'VARCHAR(20)', flags: 'FK→School' },
        { name: 'grade', type: 'SMALLINT', flags: 'NOT NULL' },
        { name: 'section', type: 'VARCHAR(5)', flags: '' },
        { name: 'academic_year', type: 'VARCHAR(9)', flags: '' },
        { name: 'roll_number', type: 'SMALLINT', flags: '' },
      ]
    },
    {
      name: 'Attendance', module: 'Education', color: 'var(--violet)',
      fields: [
        { name: 'id', type: 'UUID', flags: 'PK' },
        { name: 'student_id', type: 'UUID', flags: 'FK→StudentProfile' },
        { name: 'date', type: 'DATE', flags: 'NOT NULL' },
        { name: 'status', type: 'ENUM(P,A,L,H)', flags: 'NOT NULL' },
        { name: 'marked_by', type: 'UUID', flags: 'FK→Teacher' },
        { name: 'consecutive_absences', type: 'SMALLINT', flags: 'COMPUTED' },
      ]
    },
    {
      name: 'AcademicPerformance', module: 'Education', color: 'var(--violet)',
      fields: [
        { name: 'id', type: 'UUID', flags: 'PK' },
        { name: 'student_id', type: 'UUID', flags: 'FK→StudentProfile' },
        { name: 'subject', type: 'VARCHAR(50)', flags: 'NOT NULL' },
        { name: 'score', type: 'DECIMAL(5,2)', flags: '' },
        { name: 'grade', type: 'VARCHAR(3)', flags: '' },
        { name: 'semester', type: 'VARCHAR(20)', flags: '' },
        { name: 'exam_type', type: 'ENUM', flags: '' },
      ]
    },
    {
      name: 'EmploymentProfile', module: 'Employment', color: 'var(--sky)',
      fields: [
        { name: 'id', type: 'UUID', flags: 'PK' },
        { name: 'sarva_jeeva_id', type: 'VARCHAR(15)', flags: 'FK→Citizen' },
        { name: 'current_employer', type: 'VARCHAR(100)', flags: '' },
        { name: 'current_role', type: 'VARCHAR(100)', flags: '' },
        { name: 'experience_years', type: 'DECIMAL(4,1)', flags: '' },
        { name: 'last_verified_at', type: 'TIMESTAMPTZ', flags: '' },
      ]
    },
    {
      name: 'Skill', module: 'Employment', color: 'var(--sky)',
      fields: [
        { name: 'id', type: 'UUID', flags: 'PK' },
        { name: 'employment_profile_id', type: 'UUID', flags: 'FK→EmploymentProfile' },
        { name: 'skill_name', type: 'VARCHAR(80)', flags: 'NOT NULL' },
        { name: 'proficiency_level', type: 'SMALLINT', flags: '0-100' },
        { name: 'verified_by', type: 'UUID', flags: 'FK→Employer' },
      ]
    },
    {
      name: 'ConsentLog', module: 'Privacy', color: '#A78BFA',
      fields: [
        { name: 'id', type: 'UUID', flags: 'PK' },
        { name: 'sarva_jeeva_id', type: 'VARCHAR(15)', flags: 'FK→Citizen' },
        { name: 'granted_to', type: 'UUID', flags: 'FK→User' },
        { name: 'data_type', type: 'VARCHAR(100)', flags: 'NOT NULL' },
        { name: 'purpose', type: 'TEXT', flags: '' },
        { name: 'granted_on', type: 'TIMESTAMPTZ', flags: '' },
        { name: 'expires_on', type: 'TIMESTAMPTZ', flags: '' },
        { name: 'status', type: 'ENUM', flags: 'Active/Revoked/Expired' },
      ]
    },
    {
      name: 'AuditLog', module: 'Privacy', color: '#A78BFA',
      fields: [
        { name: 'id', type: 'UUID', flags: 'PK' },
        { name: 'sarva_jeeva_id', type: 'VARCHAR(15)', flags: 'FK→Citizen' },
        { name: 'actor_id', type: 'UUID', flags: 'FK→User' },
        { name: 'action', type: 'TEXT', flags: 'NOT NULL' },
        { name: 'module', type: 'VARCHAR(30)', flags: '' },
        { name: 'ip_address', type: 'INET', flags: '' },
        { name: 'timestamp', type: 'TIMESTAMPTZ', flags: 'NOT NULL · IMMUTABLE' },
      ]
    },
  ]

  const MODULE_GROUPS = Array.from(new Set(TABLES.map(t => t.module)))

  return (
    <div className="animate-slide-in">
      <div className="page-header">
        <h1>Database Schema</h1>
        <p>PostgreSQL relational model · 10+ core tables · uuid-ossp · Row-level security</p>
      </div>

      <div className="alert-info mb-6">
        <div className="font-semibold text-sky-300 text-sm mb-1">🐘 PostgreSQL Architecture</div>
        <div className="text-xs text-white/55">All tables use UUID primary keys, soft deletes, and row-level security. TIMESTAMPTZ for all timestamps. Full-text search via pg_trgm. AuditLog is append-only with immutable timestamps.</div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6">
        {MODULE_GROUPS.map(mod => {
          const t = TABLES.find(t => t.module === mod)!
          return (
            <div key={mod} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ background: t.color }} />
              <span className="text-xs text-white/55">{mod}</span>
            </div>
          )
        })}
        <div className="flex items-center gap-2 ml-4">
          <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,107,53,0.25)', color: 'var(--saffron)', fontFamily: 'monospace' }}>PK</span>
          <span className="text-xs text-white/40">Primary Key</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(14,165,233,0.2)', color: 'var(--sky)', fontFamily: 'monospace' }}>FK</span>
          <span className="text-xs text-white/40">Foreign Key</span>
        </div>
      </div>

      {/* Tables grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
        {TABLES.map(table => (
          <div key={table.name} className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${table.color}30`, background: 'rgba(255,255,255,0.02)' }}>
            {/* Table header */}
            <div className="px-4 py-3 flex items-center gap-3" style={{ background: `${table.color}12`, borderBottom: `1px solid ${table.color}25` }}>
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: table.color }} />
              <span className="font-bold text-sm" style={{ color: table.color }}>{table.name}</span>
              <span className="ml-auto text-xs text-white/30">{table.module}</span>
            </div>
            {/* Fields */}
            <div className="p-2">
              {table.fields.map(field => (
                <div key={field.name} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors">
                  <span className="font-mono text-xs text-white/75 flex-1">{field.name}</span>
                  <span className="font-mono text-xs text-white/35">{field.type}</span>
                  {field.flags && (
                    <span className="text-xs px-1.5 py-0.5 rounded font-mono flex-shrink-0" style={{
                      background: field.flags.includes('PK') ? 'rgba(255,107,53,0.2)' : field.flags.includes('FK') ? 'rgba(14,165,233,0.15)' : field.flags.includes('NOT NULL') ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.06)',
                      color: field.flags.includes('PK') ? 'var(--saffron)' : field.flags.includes('FK') ? 'var(--sky)' : field.flags.includes('NOT NULL') ? 'var(--gold)' : 'rgba(255,255,255,0.4)',
                      fontSize: '10px'
                    }}>
                      {field.flags}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
