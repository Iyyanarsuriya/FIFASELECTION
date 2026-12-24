import { ShieldCheck } from 'lucide-react';
import { BrandLogo } from './Navbar';

export default function Footer({ onOpenPermissions }) {
  return (
    <footer className="border-t border-slate-200/80 bg-[#F8FAF9]">
      <div className="max-w-[1200px] mx-auto px-6 py-7 flex flex-col md:flex-row items-center justify-between gap-5">
        <BrandLogo />

        <p className="text-xs text-slate-400 text-center">
          Interactive prototype · Fictional profiles · Session only
        </p>

        <button
          type="button"
          onClick={onOpenPermissions}
          className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4 text-slate-600" />
          <span>Role permissions</span>
        </button>
      </div>
    </footer>
  );
}
