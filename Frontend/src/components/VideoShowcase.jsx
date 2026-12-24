import { Video, Play } from 'lucide-react';
import { HIGHLIGHT_VIDEOS } from '../data/landingData';

export default function VideoShowcase({ onSelectVideo, onAllHighlights }) {
  return (
    <section id="highlights" className="pb-16">
      <div id="athletes" className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B6B46]">
              VIDEO SHOWCASE
            </div>
            <h2 className="mt-1 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-slate-950">
              Players in action
            </h2>
          </div>

          <button
            type="button"
            onClick={onAllHighlights}
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Video className="w-4 h-4 text-[#0B6B46]" />
            <span>All highlights</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HIGHLIGHT_VIDEOS.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectVideo(item)}
              className="group bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/95 text-[#0B6B46] shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-4 h-4 fill-[#0B6B46] ml-0.5" />
                  </div>
                </div>
                <span className="absolute bottom-3 right-3 bg-slate-950/75 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg">
                  {item.duration}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-[16px] font-bold text-slate-950 group-hover:text-[#0B6B46] transition-colors">
                  {item.title}
                </h3>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#0B6B46]">{item.athlete}</span>
                  <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {item.meta}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
