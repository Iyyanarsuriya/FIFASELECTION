import { ScanSearch, Users, Globe, ArrowUpRight, Sparkles, ShieldCheck, Video, Compass } from 'lucide-react';
import { FEATURED_ATHLETE } from '../data/landingData';

export default function HeroSection({ onExploreAthletes, onCycleRole, onInspectAthlete }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-12 md:pt-16 md:pb-16 bg-gradient-to-b from-emerald-50/60 via-[#F8FAF9] to-[#F8FAF9]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-emerald-200/25 blur-3xl"
      />

      <div className="relative max-w-[1200px] mx-auto px-6">
        <div className="inline-flex items-center gap-2 bg-white border border-emerald-200/80 text-[#0B6B46] text-xs font-semibold px-4 py-1.5 rounded-full shadow-xs mb-7">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Global Football Scouting Network · 16 Countries</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <h1 className="text-[40px] sm:text-[52px] lg:text-[56px] font-extrabold tracking-[-0.035em] leading-[1.06] text-slate-950">
              Discover{' '}
              <span className="relative inline-block text-[#0B6B46]">
                <span className="relative z-10">football talent</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1.5 h-3 bg-[#FDE68A]/90 rounded-sm z-0"
                />
              </span>
              <br />
              from around the world.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.65] text-slate-600 max-w-[500px]">
              Watch footballers in action, explore their match performance and
              connect them with coaches and clubs looking for their next signing.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreAthletes}
                className="inline-flex items-center gap-2.5 bg-[#0C5F42] hover:bg-[#094D35] text-white text-sm font-semibold px-6 py-3.5 rounded-2xl shadow-md shadow-emerald-900/15 transition-all cursor-pointer"
              >
                <ScanSearch className="w-4 h-4" />
                <span>Explore players</span>
              </button>

              <button
                type="button"
                onClick={onCycleRole}
                className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-sm font-semibold px-5 py-3.5 rounded-2xl shadow-xs transition-all cursor-pointer"
              >
                <Users className="w-4 h-4 text-[#0B6B46]" />
                <span>Switch role</span>
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-4 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#0B6B46] mb-2" />
                <div className="text-xs font-bold text-slate-900">Verified Profiles</div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  Standardized player bio, height &amp; birth records
                </div>
              </div>

              <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-4 shadow-xs">
                <Video className="w-4 h-4 text-[#0B6B46] mb-2" />
                <div className="text-xs font-bold text-slate-900">Match Reels</div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  Position-focused dribbling, passing &amp; finishing clips
                </div>
              </div>

              <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-4 shadow-xs">
                <Compass className="w-4 h-4 text-[#0B6B46] mb-2" />
                <div className="text-xs font-bold text-slate-900">Campaign Tracking</div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  Country &amp; date-organized scouting campaigns
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] overflow-hidden shadow-[0_28px_65px_-15px_rgba(6,78,59,0.28)] bg-slate-950 border border-white/10">
              <img
                src={FEATURED_ATHLETE.bannerImage}
                alt="World Sports Connect Live Scouting"
                className="w-full h-[310px] sm:h-[340px] object-cover object-center opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/30" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 bg-slate-950/65 backdrop-blur-md border border-white/15 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full">
                  <Globe className="w-3.5 h-3.5 text-emerald-400" />
                  <span>World Sports Connect · Live Scouting</span>
                </div>

                <div className="inline-flex items-center gap-1.5 bg-amber-400/95 text-slate-950 text-[11px] font-bold px-3 py-1 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  <span>Spotlight</span>
                </div>
              </div>

              <div className="absolute inset-x-4 bottom-4 space-y-3">
                <div className="flex items-center gap-2 px-1">
                  <span className="bg-white/15 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-white/10">
                    Pace 91
                  </span>
                  <span className="bg-white/15 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-white/10">
                    Dribbling 89
                  </span>
                  <span className="bg-white/15 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-white/10">
                    xG/90 0.78
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onInspectAthlete}
                  className="w-full bg-white/95 hover:bg-white backdrop-blur-md rounded-2xl p-4 shadow-xl flex items-center justify-between gap-3 text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#0C5F42] text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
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
                    <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-[#0C5F42] text-slate-600 group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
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
