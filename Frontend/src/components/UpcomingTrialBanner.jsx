import { ClipboardList, Film, UserCheck } from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Register Campaign Talent',
    description: 'Capture player bio, country of birth, height, and auto-generated ID keys.',
    icon: ClipboardList,
  },
  {
    step: '02',
    title: 'Evaluate Match Footage',
    description: 'Review 1v1 take-ons, line-breaking passes, and finishing drills.',
    icon: Film,
  },
  {
    step: '03',
    title: 'Manage Scouting Roster',
    description: 'Update candidate records and coordinate directly with club staff.',
    icon: UserCheck,
  },
];

export default function UpcomingTrialBanner() {
  return (
    <section id="workflow" className="pb-14">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-7 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#0B6B46] shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B6B46]">
                    Step {item.step}
                  </div>
                  <h3 className="mt-0.5 text-[15px] font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
