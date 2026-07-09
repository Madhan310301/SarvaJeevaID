'use client'
import { Bell, Search, Settings, LogOut } from 'lucide-react'
import Link from 'next/link'

export default function TopNav() {
  return (
    <header className="topnav">
      {/* Search */}
      <div className="flex-1 max-w-sm relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/35" />
        <input
          type="text"
          placeholder="Search citizen by SarvaJeevaID..."
          className="input-field pl-9 h-9 text-sm"
        />
      </div>

      <div className="flex-1" />

      {/* Notifications */}
      <button className="relative w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors">
        <Bell size={17} className="text-white/65" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
      </button>

      {/* Settings */}
      <button className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors">
        <Settings size={17} className="text-white/65" />
      </button>

      {/* Role Badge */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ background: 'rgba(255,107,53,0.12)' }}>
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-xs font-bold">
          A
        </div>
        <div className="text-xs">
          <div className="font-semibold text-white leading-none">Admin</div>
          <div className="text-white/40 text-xs">Government</div>
        </div>
      </div>

      {/* Logout */}
      <Link href="/login" className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors">
        <LogOut size={17} className="text-white/65" />
      </Link>
    </header>
  )
}
