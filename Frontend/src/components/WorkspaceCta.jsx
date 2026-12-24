import { LayoutGrid } from 'lucide-react';

export default function WorkspaceCta({ currentRole, onOpenDashboard }) {
  return (
    <section id="workspace" className="pb-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="bg-[#05583D] rounded-[24px] px-7 py-9 sm:px-10 sm:py-11 shadow-[0_20px_45px_-15px_rgba(5,88,61,0.35)] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-white">
              {currentRole.workspaceTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-emerald-100/90">
              {currentRole.workspaceDescription}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDashboard}
            className="inline-flex items-center justify-center gap-2.5 bg-[#FBBF24] hover:bg-[#F59E0B] text-slate-950 text-sm font-bold px-5 py-3.5 rounded-xl shadow-sm transition-colors cursor-pointer shrink-0 self-start md:self-auto"
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Open dashboard</span>
          </button>
        </div>
      </div>
    </section>
  );
}
