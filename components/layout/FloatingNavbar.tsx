"use client";

import { cn } from "@/lib/utils";

export function FloatingNavbar() {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <nav className="glass rounded-full px-4 py-2 flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 pr-4 border-r border-slate-200/50">
          <span className="text-xl font-bold text-slate-800">Dei</span>
        </div>

        {/* Navigation Items */}
        <div className="flex items-center gap-1">
          {/* Learning Plan - Active */}
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 text-white text-sm font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Learning Plan
          </button>

          {/* Other nav icons */}
          <NavButton icon="users" />
          <NavButton icon="check" />
          <NavButton icon="mail" />
          <NavButton icon="bell" />
        </div>

        {/* Search */}
        <div className="relative ml-2">
          <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search"
            className="pl-9 pr-4 py-1.5 rounded-full bg-slate-100/80 text-sm text-slate-600 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 w-32"
          />
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200/50">
          <div className="text-right">
            <div className="text-sm font-medium text-slate-800">Ellington Thom</div>
            <div className="text-xs text-slate-400">annette@gmail.com</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-200 to-orange-300 flex items-center justify-center">
            <span className="text-sm">👤</span>
          </div>
        </div>
      </nav>
    </div>
  );
}

function NavButton({ icon }: { icon: string }) {
  const icons: Record<string, JSX.Element> = {
    users: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
      </svg>
    ),
    check: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    mail: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    bell: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  };

  return (
    <button className="p-2 rounded-full hover:bg-slate-100/80 text-slate-500 hover:text-slate-700 transition-colors">
      {icons[icon]}
    </button>
  );
}
