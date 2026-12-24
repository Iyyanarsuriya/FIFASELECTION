import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LogOut,
  User,
  ArrowLeft,
  Users,
  ShieldCheck,
  LayoutDashboard,
  HeartPulse,
  ClipboardList,
} from 'lucide-react';
import { BrandLogo } from '../components/Navbar';
import { fetchUsers } from '../api/authApi';
import { fetchPlayers } from '../api/playerApi';
import { fetchMedicalCampaigns } from '../api/medicalApi';
import OverviewTab from '../components/OverviewTab';
import AllPlayersTab from '../components/AllPlayersTab';
import PlayersTab from '../components/PlayersTab';
import MedicalCampaignTab from '../components/MedicalCampaignTab';
import AdministratorsTab from '../components/AdministratorsTab';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [authUser] = useState(() => {
    try {
      const saved = localStorage.getItem('talentflow_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [players, setPlayers] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [medicalSelectedPlayerId, setMedicalSelectedPlayerId] = useState('');
  const [campaignCountry, setCampaignCountry] = useState('Senegal');
  const [campaignDate, setCampaignDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboardData = () => {
    setLoading(true);
    Promise.all([fetchUsers(), fetchPlayers(), fetchMedicalCampaigns()])
      .then(([userData, playerData, medicalData]) => {
        setUsers(userData.users || []);
        setPlayers(playerData.players || []);
        setMedicalRecords(medicalData.records || []);
        setError('');
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Unable to load dashboard data from backend.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    if (!authUser || !localStorage.getItem('talentflow_token')) {
      navigate('/', { replace: true });
      return;
    }
    loadDashboardData();
  }, [authUser, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('talentflow_token');
    localStorage.removeItem('talentflow_user');
    navigate('/', { replace: true });
  };

  if (!authUser) {
    return null;
  }

  const adminProfiles = users.filter((u) => u.role === 'admin');

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'all-players', label: 'All Players', icon: ClipboardList },
    { id: 'players', label: 'Players', icon: Users },
    { id: 'medical', label: 'Medical Campaign', icon: HeartPulse },
    { id: 'administrators', label: 'Administrators', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen flex bg-[#F8FAF9] text-slate-900">
      {/* Sidebar */}
      <aside className="hidden md:flex md:w-64 flex-col bg-white border-r border-slate-200/80 shrink-0">
        <div className="h-[72px] px-5 flex items-center border-b border-slate-200/70">
          <Link to="/" className="focus:outline-none">
            <BrandLogo />
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Dashboard
          </div>
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0C5F42] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-[72px] bg-[#F8FAF9]/90 backdrop-blur-md border-b border-slate-200/70 px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B6B46] bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-sm transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-950">
              {activeTab === 'overview'
                ? 'Football Scouting Dashboard'
                : activeTab === 'players'
                ? 'Players'
                : activeTab === 'all-players'
                ? 'All Players'
                : activeTab === 'medical'
                ? 'Level 2 · Medical Campaign'
                : 'Administrators'}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex md:hidden items-center gap-1.5 mr-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-[#0C5F42] text-white'
                      : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-[#0B6B46] text-sm font-semibold px-3.5 py-2 rounded-xl">
              <User className="w-4 h-4" />
              <span>{authUser.fullName}</span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-sm font-medium px-3.5 py-2 rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 w-full">
          {error && (
            <div className="mb-6 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {activeTab === 'overview' && (
            <OverviewTab
              players={players}
              adminProfiles={adminProfiles}
              loading={loading}
              onAddPlayer={() => setActiveTab('players')}
            />
          )}

          {activeTab === 'all-players' && (
            <AllPlayersTab
              players={players}
              medicalRecords={medicalRecords}
              loading={loading}
              onOpenMedical={(playerId) => {
                setMedicalSelectedPlayerId(playerId);
                setActiveTab('medical');
              }}
            />
          )}

          {activeTab === 'players' && (
            <PlayersTab
              players={players}
              loading={loading}
              campaignCountry={campaignCountry}
              setCampaignCountry={setCampaignCountry}
              campaignDate={campaignDate}
              setCampaignDate={setCampaignDate}
              onPlayerCreated={(playerId) => {
                setMedicalSelectedPlayerId(playerId);
                setActiveTab('medical');
              }}
              onRefresh={loadDashboardData}
            />
          )}

          {activeTab === 'medical' && (
            <MedicalCampaignTab
              players={players}
              records={medicalRecords}
              loading={loading}
              selectedPlayerId={medicalSelectedPlayerId}
              onSelectPlayerId={setMedicalSelectedPlayerId}
              defaultCampaignCountry={campaignCountry}
              defaultCampaignDate={campaignDate}
              onRefresh={loadDashboardData}
            />
          )}

          {activeTab === 'administrators' && (
            <AdministratorsTab
              adminProfiles={adminProfiles}
              loading={loading}
              onRefresh={loadDashboardData}
            />
          )}
        </main>
      </div>
    </div>
  );
}
