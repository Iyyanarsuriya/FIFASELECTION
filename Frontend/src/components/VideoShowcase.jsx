import { Video, Play } from 'lucide-react';
import { HIGHLIGHT_VIDEOS } from '../data/landingData';

export default function VideoShowcase({ onSelectVideo, onAllHighlights }) {
  return (
    <section id="highlights" className="pb-14">
      <div id="athletes" className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B6B46]">
              VIDEO SHOWCASE
            </div>
            <h2 className="mt-1 text-[28px] sm:text-[32px] font-extrabold tracking-tight text-slate-950">
              Players in action
            </h2>
          </div>

          <button
            type="button"
            onClick={onAllHighlights}
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Video className="w-4 h-4 text-slate-600" />
            <span>All highlights</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HIGHLIGHT_VIDEOS.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectVideo(item)}
              className="group bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)] hover:shadow-[0_16px_36px_-12px_rgba(15,23,42,0.14)] transition-all cursor-pointer"
            >
              <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-slate-950/60 backdrop-blur-sm border border-white/60 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  </div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-[15px] font-bold text-slate-950 group-hover:text-[#0B6B46] transition-colors">
                  {item.title}
                </h3>
                <div className="mt-1 text-sm font-medium text-[#0B6B46]">
                  {item.athlete}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">
                  {item.meta}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
