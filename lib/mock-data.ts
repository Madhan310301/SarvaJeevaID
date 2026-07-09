// Mock data for SarvaJeevaID prototype

export const MOCK_CITIZENS = [
  {
    id: 'SJ-2001-A3K9P',
    name: 'Arjun Sharma',
    dob: '2001-07-15',
    gender: 'Male',
    bloodGroup: 'B+',
    guardian: 'Rajan Sharma',
    village: 'Rampur',
    district: 'Lucknow',
    state: 'Uttar Pradesh',
    aadhaarHash: '****-****-3421',
    photo: null,
    status: 'active',
    createdAt: '2001-07-15',
  },
  {
    id: 'SJ-2010-X7M2Q',
    name: 'Priya Devi',
    dob: '2010-03-22',
    gender: 'Female',
    bloodGroup: 'O+',
    guardian: 'Sunita Devi',
    village: 'Koilwar',
    district: 'Bhojpur',
    state: 'Bihar',
    aadhaarHash: '****-****-7785',
    photo: null,
    status: 'active',
    createdAt: '2010-03-22',
  },
]

export const MOCK_HEALTH_RECORDS = [
  {
    id: 'HR-001',
    sarvaId: 'SJ-2001-A3K9P',
    date: '2024-11-10',
    type: 'Prescription',
    doctor: 'Dr. Meera Kapoor',
    hospital: 'City Medical Centre',
    diagnosis: 'Seasonal Flu',
    medicines: ['Paracetamol 500mg', 'Cetirizine 10mg', 'Amoxicillin 250mg'],
    notes: 'Rest for 3 days; plenty of fluids',
    authorized: true,
  },
  {
    id: 'HR-002',
    sarvaId: 'SJ-2001-A3K9P',
    date: '2024-08-05',
    type: 'Lab Report',
    doctor: 'Dr. Raj Patel',
    hospital: 'Sunrise Diagnostics',
    diagnosis: 'CBC Normal',
    medicines: [],
    notes: 'All parameters within normal range',
    authorized: true,
  },
  {
    id: 'HR-003',
    sarvaId: 'SJ-2001-A3K9P',
    date: '2023-12-18',
    type: 'X-Ray',
    doctor: 'Dr. Anjali Singh',
    hospital: 'AIIMS Delhi',
    diagnosis: 'No abnormalities found',
    medicines: [],
    notes: 'Chest X-Ray – Clear',
    authorized: false,
  },
  {
    id: 'HR-004',
    sarvaId: 'SJ-2001-A3K9P',
    date: '2023-05-02',
    type: 'Vaccination',
    doctor: 'Dr. Mohan Das',
    hospital: 'PHC Rampur',
    diagnosis: 'Typhoid Vaccine',
    medicines: ['Typhoid Vi Polysaccharide'],
    notes: 'Next due: 2026-05-02',
    authorized: true,
  },
]

export const MOCK_ACADEMIC_PROGRESS = [
  { semester: 'Class 1 (S1)', math: 78, science: 72, english: 68, social: 80, hindi: 85, avg: 76.6 },
  { semester: 'Class 2 (S1)', math: 82, science: 76, english: 72, social: 78, hindi: 88, avg: 79.2 },
  { semester: 'Class 3 (S1)', math: 75, science: 80, english: 75, social: 82, hindi: 85, avg: 79.4 },
  { semester: 'Class 4 (S1)', math: 88, science: 84, english: 78, social: 85, hindi: 90, avg: 85.0 },
  { semester: 'Class 5 (S1)', math: 85, science: 88, english: 82, social: 87, hindi: 88, avg: 86.0 },
  { semester: 'Class 6 (S1)', math: 90, science: 86, english: 84, social: 88, hindi: 92, avg: 88.0 },
]

export const MOCK_ATTENDANCE = (() => {
  const records: Record<string, 'P' | 'A' | 'H' | 'L'> = {}
  const year = 2024
  for (let month = 0; month < 12; month++) {
    const days = new Date(year, month + 1, 0).getDate()
    for (let day = 1; day <= days; day++) {
      const d = new Date(year, month, day)
      const dow = d.getDay()
      const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      if (dow === 0) { records[key] = 'H'; continue }
      if (dow === 6) { records[key] = 'H'; continue }
      const r = Math.random()
      if (r < 0.07) records[key] = 'A'
      else if (r < 0.12) records[key] = 'L'
      else records[key] = 'P'
    }
  }
  return records
})()

export const MOCK_DROPOUT_ALERTS = [
  {
    id: 'DA-001',
    studentName: 'Ramu Gupta',
    sarvaId: 'SJ-2013-R9K2M',
    school: 'GPS Rampur',
    grade: '6th',
    consecutiveAbsences: 7,
    riskLevel: 'High' as const,
    lastSeen: '2024-11-28',
    officerAssigned: 'Rajesh Kumar',
    status: 'Investigating',
    notes: 'Family reported financial difficulties. Home visit scheduled.',
  },
  {
    id: 'DA-002',
    studentName: 'Mamta Yadav',
    sarvaId: 'SJ-2014-M4T8N',
    school: 'PS Koilwar',
    grade: '5th',
    consecutiveAbsences: 4,
    riskLevel: 'Medium' as const,
    lastSeen: '2024-12-01',
    officerAssigned: null,
    status: 'New',
    notes: '',
  },
  {
    id: 'DA-003',
    studentName: 'Suresh Paswan',
    sarvaId: 'SJ-2012-S7P3Q',
    school: 'GPS Patna Sahib',
    grade: '7th',
    consecutiveAbsences: 3,
    riskLevel: 'Medium' as const,
    lastSeen: '2024-12-03',
    officerAssigned: null,
    status: 'New',
    notes: '',
  },
  {
    id: 'DA-004',
    studentName: 'Kavita Singh',
    sarvaId: 'SJ-2011-K2V5T',
    school: 'GPS Nalanda',
    grade: '8th',
    consecutiveAbsences: 12,
    riskLevel: 'Critical' as const,
    lastSeen: '2024-11-22',
    officerAssigned: 'Priti Sharma',
    status: 'Resolved',
    notes: 'Student relocated. Documents transferred to new school.',
  },
]

export const MOCK_STUDENTS = [
  { id: 'SJ-2013-B2L9W', name: 'Rahul Verma', grade: '6-A', rollNo: 1 },
  { id: 'SJ-2013-C4M1X', name: 'Anjali Kumari', grade: '6-A', rollNo: 2 },
  { id: 'SJ-2013-D6N3Y', name: 'Sanjay Patel', grade: '6-A', rollNo: 3 },
  { id: 'SJ-2013-E8P5Z', name: 'Pooja Gupta', grade: '6-A', rollNo: 4 },
  { id: 'SJ-2013-F1Q7A', name: 'Dhruv Sharma', grade: '6-A', rollNo: 5 },
  { id: 'SJ-2013-G3R9B', name: 'Ritu Singh', grade: '6-A', rollNo: 6 },
  { id: 'SJ-2013-H5S2C', name: 'Amit Kumar', grade: '6-A', rollNo: 7 },
  { id: 'SJ-2013-J7T4D', name: 'Neha Yadav', grade: '6-A', rollNo: 8 },
  { id: 'SJ-2013-R9K2M', name: 'Ramu Gupta', grade: '6-A', rollNo: 9 },
  { id: 'SJ-2013-K9U6E', name: 'Deepak Jha', grade: '6-A', rollNo: 10 },
]

export const MOCK_EMPLOYMENT = {
  sarvaId: 'SJ-2001-A3K9P',
  name: 'Arjun Sharma',
  currentRole: 'Junior Software Developer',
  currentEmployer: 'TechBridge Solutions Pvt Ltd',
  experienceYears: 2,
  skills: [
    { name: 'JavaScript', level: 80 },
    { name: 'React.js', level: 75 },
    { name: 'Node.js', level: 65 },
    { name: 'SQL', level: 70 },
    { name: 'Python', level: 55 },
    { name: 'Communication', level: 85 },
  ],
  certifications: [
    { name: 'PMKVY – IT & ITES', issuer: 'NSDC', date: '2022-08-15', verified: true },
    { name: 'AWS Cloud Practitioner', issuer: 'Amazon', date: '2023-03-10', verified: true },
    { name: 'React Developer Certification', issuer: 'Meta', date: '2023-09-05', verified: false },
  ],
  workHistory: [
    { role: 'Intern – Frontend Developer', employer: 'StartupX', from: '2022-06', to: '2022-09', verified: true },
    { role: 'Junior Developer', employer: 'TechBridge Solutions', from: '2023-01', to: 'Present', verified: true },
  ],
  jobMatches: [
    { title: 'Full Stack Developer', company: 'Infosys BPM', match: 88, location: 'Bengaluru', type: 'Full-time' },
    { title: 'React Developer', company: 'Wipro Digital', match: 85, location: 'Hyderabad', type: 'Full-time' },
    { title: 'Software Engineer – PMKVY', company: 'CSC E-Governance', match: 79, location: 'Remote', type: 'Contract' },
  ],
}

export const MOCK_WELFARE_SCHEMES = [
  {
    id: 'WS-001',
    name: 'PM Scholarship Scheme',
    ministry: 'Ministry of Education',
    amount: '₹12,000/year',
    eligible: true,
    status: 'Applied',
    appliedDate: '2024-09-15',
    benefit: 'Education',
    icon: '🎓',
  },
  {
    id: 'WS-002',
    name: 'Ayushman Bharat – PMJAY',
    ministry: 'Ministry of Health',
    amount: '₹5 Lakh health cover',
    eligible: true,
    status: 'Active',
    appliedDate: '2022-04-01',
    benefit: 'Health',
    icon: '🏥',
  },
  {
    id: 'WS-003',
    name: 'PM SVANidhi – Street Vendor',
    ministry: 'Ministry of Housing',
    amount: '₹50,000 loan',
    eligible: false,
    status: 'Not Eligible',
    appliedDate: null,
    benefit: 'Livelihood',
    icon: '💼',
  },
  {
    id: 'WS-004',
    name: 'MNREGA – Employment Guarantee',
    ministry: 'Ministry of Rural Development',
    amount: '100 days work guarantee',
    eligible: true,
    status: 'Pending',
    appliedDate: '2024-11-20',
    benefit: 'Employment',
    icon: '🌾',
  },
]

export const MOCK_CONSENT_RECORDS = [
  {
    id: 'C-001',
    grantedTo: 'Dr. Meera Kapoor',
    role: 'Doctor',
    dataType: 'Health Records – Full Access',
    grantedOn: '2024-10-01',
    expiresOn: '2025-10-01',
    purpose: 'Ongoing Treatment',
    status: 'Active',
  },
  {
    id: 'C-002',
    grantedTo: 'TechBridge Solutions HR',
    role: 'Employer',
    dataType: 'Employment & Skill Profile',
    grantedOn: '2023-01-10',
    expiresOn: '2025-01-10',
    purpose: 'Employment Verification',
    status: 'Active',
  },
  {
    id: 'C-003',
    grantedTo: 'Dr. Raj Patel',
    role: 'Doctor',
    dataType: 'Lab Reports Only',
    grantedOn: '2024-08-01',
    expiresOn: '2024-12-31',
    purpose: 'Second Opinion',
    status: 'Expired',
  },
]

export const MOCK_AUDIT_LOG = [
  { id: 'AL-001', actor: 'Dr. Meera Kapoor', action: 'Viewed Health Record HR-001', timestamp: '2024-11-10 10:32:15', ip: '192.168.1.45', module: 'Healthcare', purpose: 'Treatment' },
  { id: 'AL-002', actor: 'TechBridge HR Portal', action: 'Downloaded Employment Profile', timestamp: '2024-11-08 14:10:00', ip: '10.0.0.12', module: 'Employment', purpose: 'Verification' },
  { id: 'AL-003', actor: 'Dr. Raj Patel', action: 'Viewed Lab Report HR-002', timestamp: '2024-08-05 09:15:22', ip: '203.122.5.77', module: 'Healthcare', purpose: 'Second Opinion' },
  { id: 'AL-004', actor: 'System (Auto)', action: 'Welfare eligibility re-evaluated', timestamp: '2024-09-01 00:00:00', ip: 'SYSTEM', module: 'Welfare', purpose: 'Automated' },
  { id: 'AL-005', actor: 'Rajesh Kumar (Officer)', action: 'Viewed Dropout Alert DA-001', timestamp: '2024-12-02 11:45:33', ip: '172.16.0.5', module: 'Education', purpose: 'Investigation' },
]

export const MOCK_ADMIN_STATS = {
  totalCitizens: 14_82_735,
  activeHealthProfiles: 9_24_182,
  enrolledStudents: 4_12_839,
  employmentRate: 68.4,
  dropoutAlerts: 1247,
  resolvedAlerts: 986,
  welfareActive: 7_38_421,
  statesCovered: 28,
}

export const MONTHLY_DROPOUT_DATA = [
  { month: 'Jan', alerts: 145, resolved: 112 },
  { month: 'Feb', alerts: 132, resolved: 118 },
  { month: 'Mar', alerts: 168, resolved: 140 },
  { month: 'Apr', alerts: 124, resolved: 108 },
  { month: 'May', alerts: 95,  resolved: 90  },
  { month: 'Jun', alerts: 185, resolved: 155 },
  { month: 'Jul', alerts: 210, resolved: 168 },
  { month: 'Aug', alerts: 198, resolved: 175 },
  { month: 'Sep', alerts: 175, resolved: 160 },
  { month: 'Oct', alerts: 152, resolved: 138 },
  { month: 'Nov', alerts: 140, resolved: 126 },
  { month: 'Dec', alerts: 128, resolved: 115 },
]

export const LITERACY_DATA = [
  { year: '2019', rate: 74.2 },
  { year: '2020', rate: 75.8 },
  { year: '2021', rate: 77.3 },
  { year: '2022', rate: 78.9 },
  { year: '2023', rate: 80.4 },
  { year: '2024', rate: 82.1 },
]

export const HEALTH_USAGE_BY_REGION = [
  { name: 'North', value: 28 },
  { name: 'South', value: 24 },
  { name: 'East', value: 22 },
  { name: 'West', value: 16 },
  { name: 'Central', value: 10 },
]

export const EMPLOYMENT_BY_SECTOR = [
  { sector: 'IT & Services', count: 185420 },
  { sector: 'Agriculture', count: 342810 },
  { sector: 'Manufacturing', count: 218330 },
  { sector: 'Healthcare', count: 97650 },
  { sector: 'Education', count: 124520 },
  { sector: 'Construction', count: 155280 },
]
