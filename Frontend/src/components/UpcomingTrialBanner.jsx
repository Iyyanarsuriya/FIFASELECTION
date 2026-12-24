import { Calendar } from 'lucide-react';
import { UPCOMING_TRIAL } from '../data/landingData';

export default function UpcomingTrialBanner({ onViewTrials }) {
  return (
    <section id="trials" className="pb-14">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="bg-white border border-slate-200/80 rounded-2xl px-5 py-4 sm:px-6 sm:py-5 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#0B6B46] shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0B6B46]">
                {UPCOMING_TRIAL.eyebrow}
              </div>
              <div className="mt-0.5 text-[16px] sm:text-[17px] font-bold text-slate-950">
                {UPCOMING_TRIAL.details}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onViewTrials}
            className="inline-flex items-center justify-center bg-[#0C5F42] hover:bg-[#094D35] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer shrink-0"
          >
            View trials
          </button>
        </div>
      </div>
    </section>
  );
}
