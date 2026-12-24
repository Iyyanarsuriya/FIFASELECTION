import { useState } from 'react';
import { X, Play, ShieldCheck, CheckCircle2, Calendar, MapPin } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import UpcomingTrialBanner from './components/UpcomingTrialBanner';
import VideoShowcase from './components/VideoShowcase';
import WorkspaceCta from './components/WorkspaceCta';
import Footer from './components/Footer';
import { ROLES, FEATURED_ATHLETE, UPCOMING_TRIAL } from './data/landingData';

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [currentRole, setCurrentRole] = useState(ROLES[0]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [modalContent, setModalContent] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);

  const handleCycleRole = () => {
    const currentIndex = ROLES.findIndex((r) => r.id === currentRole.id);
    const nextRole = ROLES[(currentIndex + 1) % ROLES.length];
    setCurrentRole(nextRole);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9] text-slate-900">
      <Navbar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        onLoginClick={() => setLoginOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onExploreAthletes={() => {
            setActiveNav('athletes');
            document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onCycleRole={handleCycleRole}
          onInspectAthlete={() =>
            setModalContent({
              title: FEATURED_ATHLETE.name,
              subtitle: FEATURED_ATHLETE.meta,
              badge: FEATURED_ATHLETE.status,
              body: 'Verified TalentFlow profile with 14 tracked matches, 0.78 xG/90, and upcoming Northbank FC trial invitation.',
            })
          }
        />

        <UpcomingTrialBanner
          onViewTrials={() =>
            setModalContent({
              title: UPCOMING_TRIAL.eyebrow,
              subtitle: UPCOMING_TRIAL.details,
              badge: 'Active Trial',
              body: 'Regional football scouting showcase hosted in London, UK. Shortlisted strikers, midfielders, and wingers are eligible for direct trial invitation.',
            })
          }
        />

        <VideoShowcase
          onSelectVideo={(video) => setSelectedVideo(video)}
          onAllHighlights={() =>
            setModalContent({
              title: 'All Highlight Reels',
              subtitle: '8 Verified Football Reels · 16 Countries',
              badge: 'Video Library',
              body: 'Showing the 3 featured football reels on the landing page. Open the workspace dashboard to filter all 8 reels by position, age group, and country.',
            })
          }
        />

        <WorkspaceCta
          currentRole={currentRole}
          onOpenDashboard={() => setLoginOpen(true)}
        />
      </main>

      <Footer
        onOpenPermissions={() =>
          setModalContent({
            title: 'Role Permissions',
            subtitle: `Active role: ${currentRole.label}`,
            badge: 'Access Control',
            body: 'Permissions update automatically when you switch roles from the header or hero action.',
            items: currentRole.permissions,
          })
        }
      />

      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-slate-900">
              <img
                src={selectedVideo.thumbnail}
                alt={selectedVideo.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-slate-950/35 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/95 text-[#0B6B46] flex items-center justify-center shadow-lg">
                  <Play className="w-6 h-6 fill-[#0B6B46] ml-0.5" />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950/80 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3.5 right-3.5 bg-slate-950/75 text-white text-xs font-semibold px-2.5 py-1 rounded-md">
                {selectedVideo.duration}
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-950">{selectedVideo.title}</h3>
                  <p className="text-sm font-medium text-[#0B6B46]">{selectedVideo.athlete}</p>
                </div>
                <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  {selectedVideo.meta}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {selectedVideo.summary}
              </p>
            </div>
          </div>
        </div>
      )}

      {modalContent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalContent(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-[#0B6B46] text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {modalContent.badge}
                </span>
                <h3 className="text-xl font-bold text-slate-950">{modalContent.title}</h3>
                <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-1.5">
                  {modalContent.title.includes('TRIAL') ? (
                    <Calendar className="w-3.5 h-3.5 text-[#0B6B46]" />
                  ) : (
                    <MapPin className="w-3.5 h-3.5 text-[#0B6B46]" />
                  )}
                  {modalContent.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalContent(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">{modalContent.body}</p>

            {modalContent.items && (
              <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                {modalContent.items.map((perm) => (
                  <li key={perm} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0B6B46] shrink-0 mt-0.5" />
                    <span>{perm}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setModalContent(null)}
                className="bg-[#0C5F42] hover:bg-[#094D35] text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {loginOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLoginOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-950">Sign in to TalentFlow</h3>
                <p className="text-sm text-slate-500 mt-1">
                  Access your scouting workspace and athlete reports.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLoginOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              className="mt-5 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setLoginOpen(false);
              }}
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  placeholder="scout@worldsportsconnect.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0C5F42] hover:bg-[#094D35] text-white text-sm font-semibold py-3 rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
