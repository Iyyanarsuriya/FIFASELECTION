import { ScanSearch, Users, Globe, ArrowUpRight } from 'lucide-react';
import { FEATURED_ATHLETE, HERO_STATS } from '../data/landingData';

export default function HeroSection({ onExploreAthletes, onCycleRole, onInspectAthlete }) {
  return (
    <section id="home" className="pt-10 pb-10 md:pt-14 md:pb-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="inline-flex items-center gap-2 bg-emerald-50/90 border border-emerald-200/80 text-[#0B6B46] text-xs font-medium px-3.5 py-1.5 rounded-full mb-7">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Global Football Scouting Network · 16 Countries</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <h1 className="text-[40px] sm:text-[50px] lg:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.08] text-slate-950">
              Discover{' '}
              <span className="relative inline-block text-[#0B6B46]">
                <span className="relative z-10">football talent</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-2.5 bg-[#FDE68A]/85 rounded-sm z-0"
                />
              </span>
              <br />
              from around the world.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-slate-600 max-w-[490px]">
              Watch footballers in action, explore their match performance and
              connect them with coaches and clubs looking for their next signing.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreAthletes}
                className="inline-flex items-center gap-2.5 bg-[#0C5F42] hover:bg-[#094D35] text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <ScanSearch className="w-4 h-4" />
                <span>Explore players</span>
              </button>

              <button
                type="button"
                onClick={onCycleRole}
                className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 text-sm font-semibold px-5 py-3 rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <Users className="w-4 h-4 text-slate-600" />
                <span>Switch role</span>
              </button>
            </div>

            <div className="mt-9 pt-7 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="text-[24px] font-bold tracking-tight text-slate-950">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[26px] overflow-hidden shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18)] bg-slate-900">
              <img
                src={FEATURED_ATHLETE.bannerImage}
                alt="World Sports Connect Live Scouting"
                className="w-full h-[270px] sm:h-[295px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20" />

              <div className="absolute top-4 left-4">
                <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm text-slate-800 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm">
                  <Globe className="w-3.5 h-3.5 text-[#0B6B46]" />
                  <span>World Sports Connect · Live Scouting</span>
                </div>
              </div>

              <div className="absolute inset-x-4 bottom-4">
                <button
                  type="button"
                  onClick={onInspectAthlete}
                  className="w-full bg-white/95 hover:bg-white backdrop-blur-md rounded-2xl p-3.5 sm:px-4 sm:py-3.5 shadow-lg flex items-center justify-between gap-3 text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#0C5F42] text-white font-bold text-sm flex items-center justify-center shrink-0">
                      {FEATURED_ATHLETE.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[15px] font-bold text-slate-900 truncate">
                        {FEATURED_ATHLETE.name}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {FEATURED_ATHLETE.meta}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="inline-flex items-center bg-emerald-50 text-[#0B6B46] border border-emerald-200/80 text-xs font-semibold px-2.5 py-1 rounded-full">
                      {FEATURED_ATHLETE.status}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-[#0B6B46] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
