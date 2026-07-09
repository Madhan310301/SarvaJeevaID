'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LucideIcon,
  LayoutDashboard, User, Heart, GraduationCap, Briefcase,
  HandHeart, Shield, BarChart3, Network, Database, Code2,
  AlertTriangle, ClipboardList, ChevronDown
} from 'lucide-react'
import { useState } from 'react'

type NavItem = {
  href?: string
  icon: LucideIcon
  label: string
  children?: { href: string; label: string }[]
}

const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: 'CORE',
    items: [
      { href: '/', icon: LayoutDashboard, label: 'Home' },
      { href: '/citizen/SJ-2001-A3K9P', icon: User, label: 'Citizen Profile' },
      { href: '/register', icon: ClipboardList, label: 'Register Citizen' },
    ]
  },
  {
    label: 'MODULES',
    items: [
      { href: '/healthcare', icon: Heart, label: 'Healthcare' },
      {
        icon: GraduationCap, label: 'Education', children: [
          { href: '/education/progress/SJ-2010-X7M2Q', label: 'Academic Progress' },
          { href: '/education/attendance', label: 'Attendance' },
          { href: '/education/dropout-alerts', label: 'Dropout Alerts' },
        ]
      },
      { href: '/employment', icon: Briefcase, label: 'Employment' },
      { href: '/welfare', icon: HandHeart, label: 'Welfare' },
      { href: '/consent', icon: Shield, label: 'Consent & Privacy' },
    ]
  },
  {
    label: 'ADMINISTRATION',
    items: [
      { href: '/admin', icon: BarChart3, label: 'Analytics Dashboard' },
      { href: '/architecture', icon: Network, label: 'System Architecture' },
      { href: '/database-schema', icon: Database, label: 'Database Schema' },
      { href: '/api-docs', icon: Code2, label: 'API Documentation' },
    ]
  }
]

export default function Sidebar() {
  const pathname = usePathname()
  const [openGroup, setOpenGroup] = useState<string | null>('Education')

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: 'linear-gradient(135deg, #FF6B35, #F59E0B)' }}>
            🇮🇳
          </div>
          <div>
            <div className="font-bold text-sm leading-tight gradient-text">SarvaJeevaID</div>
            <div className="text-xs text-white/40">Integrated Life System</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-3 space-y-4">
        {NAV_GROUPS.map(group => (
          <div key={group.label}>
            <div className="px-3 py-1 text-xs font-semibold tracking-widest text-white/25 mb-1">
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map(item => {
                if (item.children) {
                  const isOpen = openGroup === item.label
                  const isActive = item.children.some(c => pathname === c.href)
                  return (
                    <div key={item.label}>
                      <button
                        onClick={() => setOpenGroup(isOpen ? null : item.label)}
                        className={`sidebar-item w-full justify-between ${isActive ? 'active' : ''}`}
                      >
                        <span className="flex items-center gap-2.5">
                          <item.icon size={16} />
                          {item.label}
                        </span>
                        <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="ml-4 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
                          {item.children.map(child => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={`sidebar-item text-xs ${pathname === child.href ? 'active' : ''}`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                }
                return (
                  <Link
                    key={item.href || item.label}
                    href={item.href || '#'}
                    className={`sidebar-item ${pathname === item.href ? 'active' : ''}`}
                  >
                    <item.icon size={16} />
                    {item.label}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
        <div className="text-xs text-center text-white/25">
          Made in India 🇮🇳 for India<br />
          <span className="text-white/15">v1.0 Prototype</span>
        </div>
      </div>
    </aside>
  )
}
