import { Globe, LogIn, LogOut, User } from 'lucide-react';
import { NAV_ITEMS } from '../data/landingData';

export function BrandLogo() {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="w-9 h-9 rounded-full bg-[#0B6B46] flex items-center justify-center text-white shadow-sm shrink-0">
        <Globe className="w-5 h-5 stroke-[1.75]" />
      </div>
      <div className="leading-tight">
        <div className="text-[15px] font-bold tracking-tight text-slate-900">
          World Sports Connect
        </div>
        <div className="text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase">
          TALENTFLOW
        </div>
      </div>
    </div>
  );
}

export default function Navbar({
  activeNav,
  onSelectNav,
  authUser,
  onLoginClick,
  onLogoutClick,
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#F8FAF9]/90 backdrop-blur-md border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={() => onSelectNav('home')}
          className="focus:outline-none"
        >
          <BrandLogo />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => onSelectNav(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#0B6B46] font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full bg-[#0B6B46]" />
                )}
              </a>
            );
          })}
        </nav>

        {authUser ? (
          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-[#0B6B46] text-sm font-semibold px-3.5 py-2 rounded-xl">
              <User className="w-4 h-4" />
              <span>{authUser.fullName}</span>
            </div>
            <button
              type="button"
              onClick={onLogoutClick}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-sm font-medium px-3.5 py-2 rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onLoginClick}
            className="inline-flex items-center gap-2 bg-[#0C5F42] hover:bg-[#094D35] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
          >
            <LogIn className="w-4 h-4 text-emerald-100" />
            <span>Login</span>
          </button>
        )}
      </div>
    </header>
  );
}
