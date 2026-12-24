import { Calendar, ArrowRight } from 'lucide-react';
import { UPCOMING_TRIAL } from '../data/landingData';

export default function UpcomingTrialBanner({ onViewTrials }) {
  return (
    <section id="trials" className="pb-14">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="bg-slate-950 text-white rounded-3xl px-6 py-5 sm:px-8 sm:py-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-amber-400">
                {UPCOMING_TRIAL.eyebrow}
              </div>
              <div className="mt-0.5 text-[17px] sm:text-[18px] font-bold text-white">
                {UPCOMING_TRIAL.details}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onViewTrials}
            className="inline-flex items-center justify-center gap-2 bg-[#0C5F42] hover:bg-[#0E7450] text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer shrink-0"
          >
            <span>View trials</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
