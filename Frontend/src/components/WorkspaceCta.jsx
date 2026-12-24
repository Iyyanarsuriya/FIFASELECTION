import { LayoutGrid } from 'lucide-react';

export default function WorkspaceCta({ currentRole, onOpenDashboard }) {
  return (
    <section id="workspace" className="pb-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="relative overflow-hidden bg-gradient-to-r from-[#044E36] via-[#05583D] to-[#0A6E4D] rounded-[28px] px-7 py-10 sm:px-12 sm:py-12 shadow-[0_24px_50px_-15px_rgba(5,88,61,0.4)] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-64 h-64 rounded-full border-[24px] border-white/5"
          />

          <div className="relative max-w-xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300 mb-2">
              Scouting Platform
            </span>
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-white">
              {currentRole.workspaceTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-emerald-100/90">
              {currentRole.workspaceDescription}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDashboard}
            className="relative inline-flex items-center justify-center gap-2.5 bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 text-sm font-bold px-6 py-4 rounded-2xl shadow-md transition-all cursor-pointer shrink-0 self-start md:self-auto"
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Open dashboard</span>
          </button>
        </div>
      </div>
    </section>
  );
}
