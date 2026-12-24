import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LogOut,
  User,
  ArrowLeft,
  Users,
  ShieldCheck,
  Globe,
  LayoutDashboard,
  Plus,
  X,
  CheckCircle2,
  RotateCcw,
  HeartPulse,
  Search,
  ClipboardList,
} from 'lucide-react';
import { BrandLogo } from '../components/Navbar';
import { fetchUsers, registerUser } from '../api/authApi';
import { fetchPlayers, createPlayer, updatePlayer } from '../api/playerApi';
import { fetchMedicalCampaigns } from '../api/medicalApi';
import SearchableCountrySelect from '../components/SearchableCountrySelect';
import MedicalCampaignTab from '../components/MedicalCampaignTab';

function formatDobKey(surname, firstName, isoDate) {
  if (!surname && !firstName) return '';
  if (!isoDate) return `${surname.toUpperCase()} ${firstName}`.trim();
  const [yyyy, mm, dd] = isoDate.split('-');
  if (!yyyy || !mm || !dd) return `${surname.toUpperCase()} ${firstName}`.trim();
  return `${surname.toUpperCase()} ${firstName} ${dd}/${mm}/${yyyy}`.trim();
}

function generateIdNoPreview() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}_${pad(now.getMonth() + 1)}_${pad(now.getDate())}_${pad(
    now.getHours()
  )}_${pad(now.getMinutes())}_${pad(now.getSeconds())}`;
}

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
  const [playerSearchQuery, setPlayerSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Administrator creation modal state
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminSurname, setAdminSurname] = useState('');
  const [adminFirstName, setAdminFirstName] = useState('');
  const [adminDob, setAdminDob] = useState('');
  const [adminCountry, setAdminCountry] = useState('');
  const [adminSex, setAdminSex] = useState('M');
  const [adminHeight, setAdminHeight] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [creatingAdmin, setCreatingAdmin] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [adminSuccess, setAdminSuccess] = useState('');

  // Campaign & action header state
  const [campaignCountry, setCampaignCountry] = useState('Senegal');
  const [campaignDate, setCampaignDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [actionMode, setActionMode] = useState('create');
  const [selectedPlayerId, setSelectedPlayerId] = useState('');

  // Player creation state
  const [playerSurname, setPlayerSurname] = useState('');
  const [playerFirstName, setPlayerFirstName] = useState('');
  const [playerDob, setPlayerDob] = useState('');
  const [playerCountry, setPlayerCountry] = useState('');
  const [playerSex, setPlayerSex] = useState('M');
  const [playerHeight, setPlayerHeight] = useState('');
  const [playerEmail, setPlayerEmail] = useState('');
  const [playerTelephone, setPlayerTelephone] = useState('');
  const [playerPostalAddress, setPlayerPostalAddress] = useState('');
  const [playerCreationDate, setPlayerCreationDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [playerIdNo, setPlayerIdNo] = useState(() => generateIdNoPreview());
  const [creatingPlayer, setCreatingPlayer] = useState(false);
  const [playerError, setPlayerError] = useState('');
  const [playerSuccess, setPlayerSuccess] = useState('');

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

  const openAdminModal = () => {
    setAdminError('');
    setAdminSuccess('');
    setAdminModalOpen(true);
  };

  const openPlayerForm = () => {
    setActiveTab('players');
    setPlayerError('');
    setPlayerSuccess('');
    setPlayerCreationDate(new Date().toISOString().slice(0, 10));
    setPlayerIdNo(generateIdNoPreview());
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    setAdminError('');
    setAdminSuccess('');
    setCreatingAdmin(true);

    try {
      const fullName = `${adminFirstName.trim()} ${adminSurname.trim()}`.trim();
      const surnameFirstNameDobKey = formatDobKey(
        adminSurname.trim(),
        adminFirstName.trim(),
        adminDob
      );

      await registerUser({
        fullName,
        email: adminEmail.trim(),
        password: adminPassword,
        role: 'admin',
        surnameFirstNameDobKey,
        surname: adminSurname.trim(),
        firstName: adminFirstName.trim(),
        dateOfBirth: adminDob || null,
        countryOfBirth: adminCountry.trim() || null,
        sex: adminSex,
        height: adminHeight ? Number(adminHeight) : null,
      });

      setAdminSuccess(`Administrator "${fullName}" created successfully.`);
      setAdminSurname('');
      setAdminFirstName('');
      setAdminDob('');
      setAdminCountry('');
      setAdminSex('M');
      setAdminHeight('');
      setAdminEmail('');
      setAdminPassword('');
      setAdminModalOpen(false);
      loadDashboardData();
    } catch (err) {
      setAdminError(
        err.response?.data?.message || 'Failed to create administrator. Please check your inputs.'
      );
    } finally {
      setCreatingAdmin(false);
    }
  };

  const handleClearCampaignForm = () => {
    setActionMode('create');
    setSelectedPlayerId('');
    setPlayerSurname('');
    setPlayerFirstName('');
    setPlayerDob('');
    setPlayerCountry('');
    setPlayerSex('M');
    setPlayerHeight('');
    setPlayerEmail('');
    setPlayerTelephone('');
    setPlayerPostalAddress('');
    setPlayerCreationDate(new Date().toISOString().slice(0, 10));
    setPlayerIdNo(generateIdNoPreview());
    setPlayerError('');
    setPlayerSuccess('');
  };

  const handleSelectCandidateForUpdate = (id) => {
    setSelectedPlayerId(id);
    setPlayerError('');
    setPlayerSuccess('');
    const found = players.find((p) => p.id === id);
    if (!found) return;
    setPlayerSurname(found.surname || '');
    setPlayerFirstName(found.firstName || '');
    setPlayerDob(found.dateOfBirth || '');
    setPlayerCountry(found.countryOfBirth || '');
    setPlayerSex(found.sex || 'M');
    setPlayerHeight(found.height != null ? String(found.height) : '');
    setPlayerEmail(found.emailAddress || '');
    setPlayerTelephone(found.telephone || '');
    setPlayerPostalAddress(found.postalAddress || '');
    setPlayerCreationDate(found.creationUpdateDate || new Date().toISOString().slice(0, 10));
    setPlayerIdNo(found.idNo || '');
  };

  const handleCreatePlayer = async (e) => {
    e.preventDefault();
    setPlayerError('');
    setPlayerSuccess('');
    setCreatingPlayer(true);

    try {
      const payload = {
        surnameFirstNameDobKey: formatDobKey(
          playerSurname.trim(),
          playerFirstName.trim(),
          playerDob
        ),
        surname: playerSurname.trim(),
        firstName: playerFirstName.trim(),
        dateOfBirth: playerDob || null,
        countryOfBirth: playerCountry.trim() || null,
        sex: playerSex || null,
        height: playerHeight ? Number(playerHeight) : null,
        emailAddress: playerEmail.trim() || null,
        telephone: playerTelephone.trim() || null,
        postalAddress: playerPostalAddress.trim() || null,
        creationUpdateDate: playerCreationDate || null,
        campaignCountry: campaignCountry || null,
        campaignDate: campaignDate || null,
        idNo: playerIdNo || null,
      };

      if (actionMode === 'update' && selectedPlayerId) {
        const res = await updatePlayer(selectedPlayerId, payload);
        setPlayerSuccess(`Player "${res.player.surnameFirstNameDobKey}" updated successfully.`);
      } else {
        const res = await createPlayer(payload);
        setPlayerSuccess(
          `Player "${res.player.surnameFirstNameDobKey}" created (ID: ${res.player.idNo}).`
        );
        setMedicalSelectedPlayerId(res.player.id);
        setActiveTab('medical');
      }

      setActionMode('create');
      setSelectedPlayerId('');
      setPlayerSurname('');
      setPlayerFirstName('');
      setPlayerDob('');
      setPlayerCountry('');
      setPlayerSex('M');
      setPlayerHeight('');
      setPlayerEmail('');
      setPlayerTelephone('');
      setPlayerPostalAddress('');
      setPlayerCreationDate(new Date().toISOString().slice(0, 10));
      setPlayerIdNo(generateIdNoPreview());
      loadDashboardData();
    } catch (err) {
      setPlayerError(
        err.response?.data?.message || 'Failed to save player. Please check your inputs.'
      );
    } finally {
      setCreatingPlayer(false);
    }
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

  const renderPlayersTable = () => {
    if (loading) {
      return <div className="p-8 text-center text-sm text-slate-500">Loading players...</div>;
    }
    if (players.length === 0) {
      return (
        <div className="p-8 text-center text-sm text-slate-500">
          No players yet. Click <span className="font-semibold text-[#0B6B46]">+</span> to create a player.
        </div>
      );
    }
    return (
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="px-4 py-3.5 whitespace-nowrap">Condensed Key</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Surname</th>
              <th className="px-4 py-3.5 whitespace-nowrap">First Name</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Date of Birth</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Country of Birth</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Sex</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Height</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Email Address</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Telephone</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Postal Address</th>
              <th className="px-4 py-3.5 whitespace-nowrap">Creation/Update Date</th>
              <th className="px-4 py-3.5 whitespace-nowrap">ID No.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {players.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                <td className="px-4 py-3.5 font-medium text-slate-900 whitespace-nowrap">
                  {p.surnameFirstNameDobKey}
                </td>
                <td className="px-4 py-3.5 whitespace-nowrap">{p.surname}</td>
                <td className="px-4 py-3.5 whitespace-nowrap">{p.firstName}</td>
                <td className="px-4 py-3.5 whitespace-nowrap">{p.dateOfBirth || '—'}</td>
                <td className="px-4 py-3.5 whitespace-nowrap">{p.countryOfBirth || '—'}</td>
                <td className="px-4 py-3.5 whitespace-nowrap">{p.sex || '—'}</td>
                <td className="px-4 py-3.5 whitespace-nowrap">{p.height || '—'}</td>
                <td className="px-4 py-3.5 whitespace-nowrap">{p.emailAddress || '—'}</td>
                <td className="px-4 py-3.5 whitespace-nowrap">{p.telephone || '—'}</td>
                <td className="px-4 py-3.5 whitespace-nowrap">{p.postalAddress || '—'}</td>
                <td className="px-4 py-3.5 whitespace-nowrap">{p.creationUpdateDate || '—'}</td>
                <td className="px-4 py-3.5 font-mono text-xs text-slate-600 whitespace-nowrap">
                  {p.idNo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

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
                onClick={() => {
                  setActiveTab(item.id);
                  setAdminError('');
                  setAdminSuccess('');
                  setPlayerError('');
                  setPlayerSuccess('');
                }}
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
            {/* Mobile tab switcher */}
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

          {activeTab === 'overview' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
                    <span>Player Profiles</span>
                    <Users className="w-4 h-4 text-[#0B6B46]" />
                  </div>
                  <div className="mt-2 text-2xl font-bold text-slate-950">{players.length}</div>
                </div>

                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
                    <span>Administrators</span>
                    <ShieldCheck className="w-4 h-4 text-[#0B6B46]" />
                  </div>
                  <div className="mt-2 text-2xl font-bold text-slate-950">
                    {adminProfiles.length}
                  </div>
                </div>

                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
                    <span>Countries</span>
                    <Globe className="w-4 h-4 text-[#0B6B46]" />
                  </div>
                  <div className="mt-2 text-2xl font-bold text-slate-950">
                    {new Set(players.map((p) => p.countryOfBirth).filter(Boolean)).size}
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
                  <h2 className="text-base font-bold text-slate-950">Player Profiles</h2>
                  <button
                    type="button"
                    onClick={openPlayerForm}
                    aria-label="Add Player"
                    className="inline-flex items-center justify-center w-9 h-9 bg-[#0C5F42] hover:bg-[#094D35] text-white rounded-xl shadow-sm transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {renderPlayersTable()}
              </div>
            </>
          ) : activeTab === 'players' ? (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-5 sm:p-6">
                {/* Campaign & Action Header */}
                <div className="mb-4 pb-4 border-b border-slate-200/80 space-y-3">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold text-slate-950">
                        {actionMode === 'update' ? 'Update Player' : 'Create New Player'}
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        To update, select <span className="font-semibold text-slate-700">Update</span> in Actions and choose a candidate. On creation, the key is generated automatically.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleClearCampaignForm}
                      className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors cursor-pointer self-start lg:self-auto"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Clear Campaign Form</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-[#F8FAF9] border border-slate-200/70 rounded-2xl p-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Campaign Country
                      </label>
                      <SearchableCountrySelect
                        value={campaignCountry}
                        onChange={setCampaignCountry}
                        placeholder="Select country..."
                        accentText
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Campaign Date
                      </label>
                      <input
                        type="date"
                        value={campaignDate}
                        onChange={(e) => setCampaignDate(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Actions (Choose Action)
                      </label>
                      <select
                        value={actionMode}
                        onChange={(e) => {
                          const mode = e.target.value;
                          setActionMode(mode);
                          if (mode === 'create') {
                            handleClearCampaignForm();
                          }
                        }}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                      >
                        <option value="create">Create</option>
                        <option value="update">Update</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Search Candidate {actionMode === 'update' ? '(Required)' : '(Optional)'}
                      </label>
                      <select
                        disabled={actionMode !== 'update'}
                        value={selectedPlayerId}
                        onChange={(e) => handleSelectCandidateForUpdate(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white disabled:bg-slate-100 disabled:text-slate-400 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                      >
                        <option value="">
                          {actionMode === 'update' ? 'Select a player...' : 'Switch Actions to Update'}
                        </option>
                        {players.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.surnameFirstNameDobKey}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                  {playerError && (
                    <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">
                      {playerError}
                    </div>
                  )}

                  <form onSubmit={handleCreatePlayer} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-6">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Surname First Name Date of Birth Key (Condensed Key)
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={formatDobKey(playerSurname.trim(), playerFirstName.trim(), playerDob)}
                          placeholder="Auto-generated (e.g. BORA Yesilkaynak 02/07/1968)"
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 text-slate-600 focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Creation/Update Date
                        </label>
                        <input
                          type="date"
                          value={playerCreationDate}
                          onChange={(e) => setPlayerCreationDate(e.target.value)}
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          ID No. (Unique ID)
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={playerIdNo}
                          className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-xl bg-slate-50 text-slate-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Surname
                        </label>
                        <input
                          type="text"
                          required
                          value={playerSurname}
                          onChange={(e) => setPlayerSurname(e.target.value)}
                          placeholder="BORA"
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          First Name
                        </label>
                        <input
                          type="text"
                          required
                          value={playerFirstName}
                          onChange={(e) => setPlayerFirstName(e.target.value)}
                          placeholder="Yesilkaynak"
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Date of Birth
                        </label>
                        <input
                          type="date"
                          value={playerDob}
                          onChange={(e) => setPlayerDob(e.target.value)}
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Country of Birth
                        </label>
                        <SearchableCountrySelect
                          value={playerCountry}
                          onChange={setPlayerCountry}
                          placeholder="Country..."
                        />
                      </div>

                      <div className="sm:col-span-1">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Sex
                        </label>
                        <select
                          value={playerSex}
                          onChange={(e) => setPlayerSex(e.target.value)}
                          className="w-full px-2.5 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                        >
                          <option value="M">M</option>
                          <option value="F">F</option>
                        </select>
                      </div>

                      <div className="sm:col-span-1">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Height (m)
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          min="0.50"
                          max="2.50"
                          value={playerHeight}
                          onChange={(e) => setPlayerHeight(e.target.value)}
                          placeholder="1.75"
                          className="w-full px-2.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                      <div className="sm:col-span-4">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={playerEmail}
                          onChange={(e) => setPlayerEmail(e.target.value)}
                          placeholder="player@gmail.com"
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Telephone
                        </label>
                        <input
                          type="text"
                          value={playerTelephone}
                          onChange={(e) => setPlayerTelephone(e.target.value)}
                          placeholder="(77) 414-6222"
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Postal Address
                        </label>
                        <input
                          type="text"
                          value={playerPostalAddress}
                          onChange={(e) => setPlayerPostalAddress(e.target.value)}
                          placeholder="Street, City"
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                        />
                      </div>

                      <div className="sm:col-span-2 flex justify-end">
                        <button
                          type="submit"
                          disabled={creatingPlayer}
                          className="w-full inline-flex items-center justify-center gap-2 bg-[#0C5F42] hover:bg-[#094D35] disabled:opacity-60 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-sm transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>
                            {creatingPlayer
                              ? 'Saving...'
                              : actionMode === 'update'
                              ? 'Update'
                              : 'Create Player'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </form>
                </div>

              <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <h2 className="text-base font-bold text-slate-950">Players</h2>
                    <span className="text-xs font-semibold text-[#0B6B46] bg-emerald-50 px-2.5 py-1 rounded-full">
                      {players.length} Players
                    </span>
                  </div>
                </div>

                {playerSuccess && (
                  <div className="mx-6 mt-4 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-[#0B6B46] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{playerSuccess}</span>
                  </div>
                )}

                {renderPlayersTable()}
              </div>
            </div>
          ) : activeTab === 'all-players' ? (
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <h2 className="text-base font-bold text-slate-950">All Players</h2>
                  <span className="text-xs font-semibold text-[#0B6B46] bg-emerald-50 px-2.5 py-1 rounded-full">
                    {players.length} Players
                  </span>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={playerSearchQuery}
                    onChange={(e) => setPlayerSearchQuery(e.target.value)}
                    placeholder="Search name, ID, country..."
                    className="w-full pl-9 pr-3.5 py-2 text-xs bg-[#F8FAF9] border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                  />
                </div>
              </div>

              {loading ? (
                <div className="p-8 text-center text-sm text-slate-500">Loading players...</div>
              ) : (
                (() => {
                  const q = playerSearchQuery.trim().toLowerCase();
                  const filteredPlayers = q
                    ? players.filter((p) =>
                        [
                          p.surnameFirstNameDobKey,
                          p.surname,
                          p.firstName,
                          p.countryOfBirth,
                          p.emailAddress,
                          p.idNo,
                        ]
                          .filter(Boolean)
                          .some((v) => v.toLowerCase().includes(q))
                      )
                    : players;

                  if (filteredPlayers.length === 0) {
                    return (
                      <div className="p-8 text-center text-sm text-slate-500">
                        {players.length === 0
                          ? 'No players created yet.'
                          : 'No players match your search.'}
                      </div>
                    );
                  }

                  return (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50/80 border-b border-slate-200/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            <th className="px-4 py-3.5 whitespace-nowrap">Condensed Key</th>
                            <th className="px-4 py-3.5 whitespace-nowrap">Surname</th>
                            <th className="px-4 py-3.5 whitespace-nowrap">First Name</th>
                            <th className="px-4 py-3.5 whitespace-nowrap">Date of Birth</th>
                            <th className="px-4 py-3.5 whitespace-nowrap">Country of Birth</th>
                            <th className="px-4 py-3.5 whitespace-nowrap">Sex</th>
                            <th className="px-4 py-3.5 whitespace-nowrap">Height</th>
                            <th className="px-4 py-3.5 whitespace-nowrap">Campaign Country</th>
                            <th className="px-4 py-3.5 whitespace-nowrap">Email</th>
                            <th className="px-4 py-3.5 whitespace-nowrap">ID No.</th>
                            <th className="px-4 py-3.5 whitespace-nowrap">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                          {filteredPlayers.map((p) => (
                            <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                              <td className="px-4 py-3.5 font-medium text-slate-900 whitespace-nowrap">
                                {p.surnameFirstNameDobKey}
                              </td>
                              <td className="px-4 py-3.5 whitespace-nowrap">{p.surname}</td>
                              <td className="px-4 py-3.5 whitespace-nowrap">{p.firstName}</td>
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                {p.dateOfBirth || '—'}
                              </td>
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                {p.countryOfBirth || '—'}
                              </td>
                              <td className="px-4 py-3.5 whitespace-nowrap">{p.sex || '—'}</td>
                              <td className="px-4 py-3.5 whitespace-nowrap">{p.height || '—'}</td>
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                {p.campaignCountry || '—'}
                              </td>
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                {p.emailAddress || '—'}
                              </td>
                              <td className="px-4 py-3.5 font-mono text-xs text-slate-600 whitespace-nowrap">
                                {p.idNo}
                              </td>
                              <td className="px-4 py-3.5 whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMedicalSelectedPlayerId(p.id);
                                    setActiveTab('medical');
                                  }}
                                  className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-[#0C5F42] text-[#0B6B46] hover:text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                                >
                                  <HeartPulse className="w-3.5 h-3.5" />
                                  <span>Medical</span>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                })()
              )}
            </div>
          ) : activeTab === 'medical' ? (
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
          ) : (
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <h2 className="text-base font-bold text-slate-950">Administrators</h2>
                  <span className="text-xs font-semibold text-[#0B6B46] bg-emerald-50 px-2.5 py-1 rounded-full">
                    {adminProfiles.length} Admin
                  </span>
                </div>

                <button
                  type="button"
                  onClick={openAdminModal}
                  aria-label="Add Administrator"
                  className="inline-flex items-center justify-center w-9 h-9 bg-[#0C5F42] hover:bg-[#094D35] text-white rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {adminSuccess && (
                <div className="mx-6 mt-4 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-[#0B6B46] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{adminSuccess}</span>
                </div>
              )}

              {loading ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Loading administrators...
                </div>
              ) : adminProfiles.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  No administrator accounts found.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="px-5 py-3.5">Key</th>
                        <th className="px-5 py-3.5">Surname</th>
                        <th className="px-5 py-3.5">First Name</th>
                        <th className="px-5 py-3.5">Date of Birth</th>
                        <th className="px-5 py-3.5">Country of Birth</th>
                        <th className="px-5 py-3.5">Sex</th>
                        <th className="px-5 py-3.5">Height</th>
                        <th className="px-5 py-3.5">Email</th>
                        <th className="px-5 py-3.5">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                      {adminProfiles.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="px-5 py-3.5 font-medium text-slate-900 whitespace-nowrap">
                            {u.surnameFirstNameDobKey || '—'}
                          </td>
                          <td className="px-5 py-3.5 whitespace-nowrap">{u.surname || '—'}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap">{u.firstName || '—'}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap">{u.dateOfBirth || '—'}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap">
                            {u.countryOfBirth || '—'}
                          </td>
                          <td className="px-5 py-3.5 whitespace-nowrap">{u.sex || '—'}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap">{u.height || '—'}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap">{u.email}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap">
                            <span className="inline-flex items-center bg-emerald-50 text-[#0B6B46] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                              {u.role}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Create Administrator Modal */}
      {adminModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setAdminModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-950">Create New Administrator</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Enter administrator details to create a new account.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAdminModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {adminError && (
              <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
                {adminError}
              </div>
            )}

            <form onSubmit={handleCreateAdmin} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Surname
                  </label>
                  <input
                    type="text"
                    required
                    value={adminSurname}
                    onChange={(e) => setAdminSurname(e.target.value)}
                    placeholder="BORA"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    value={adminFirstName}
                    onChange={(e) => setAdminFirstName(e.target.value)}
                    placeholder="Yesilkaynak"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    required
                    value={adminDob}
                    onChange={(e) => setAdminDob(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Country of Birth
                  </label>
                  <input
                    type="text"
                    required
                    value={adminCountry}
                    onChange={(e) => setAdminCountry(e.target.value)}
                    placeholder="Venezuela"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Sex
                  </label>
                  <select
                    value={adminSex}
                    onChange={(e) => setAdminSex(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                  >
                    <option value="M">M</option>
                    <option value="F">F</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Height (m)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="1.00"
                    max="2.50"
                    required
                    value={adminHeight}
                    onChange={(e) => setAdminHeight(e.target.value)}
                    placeholder="1.75"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@worldsportsconnect.com"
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
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setAdminModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingAdmin}
                  className="inline-flex items-center gap-2 bg-[#0C5F42] hover:bg-[#094D35] disabled:opacity-60 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{creatingAdmin ? 'Saving...' : 'Create Administrator'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
