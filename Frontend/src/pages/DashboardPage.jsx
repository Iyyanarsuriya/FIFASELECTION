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
} from 'lucide-react';
import { BrandLogo } from '../components/Navbar';
import { fetchUsers, registerUser } from '../api/authApi';

function formatDobKey(surname, firstName, isoDate) {
  if (!surname || !firstName || !isoDate) return '';
  const [yyyy, mm, dd] = isoDate.split('-');
  if (!yyyy || !mm || !dd) return `${surname} ${firstName}`;
  return `${surname.toUpperCase()} ${firstName} ${dd}/${mm}/${yyyy}`;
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Administrator creation modal state
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [surname, setSurname] = useState('');
  const [firstName, setFirstName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [countryOfBirth, setCountryOfBirth] = useState('');
  const [sex, setSex] = useState('M');
  const [height, setHeight] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createSuccess, setCreateSuccess] = useState('');

  const loadUsers = () => {
    setLoading(true);
    fetchUsers()
      .then((data) => {
        setUsers(data.users || []);
        setError('');
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Unable to load administrators from backend.');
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
    loadUsers();
  }, [authUser, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('talentflow_token');
    localStorage.removeItem('talentflow_user');
    navigate('/', { replace: true });
  };

  const openAdminModal = () => {
    setCreateError('');
    setCreateSuccess('');
    setAdminModalOpen(true);
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    setCreateError('');
    setCreateSuccess('');
    setCreating(true);

    try {
      const fullName = `${firstName.trim()} ${surname.trim()}`.trim();
      const surnameFirstNameDobKey = formatDobKey(
        surname.trim(),
        firstName.trim(),
        dateOfBirth
      );

      await registerUser({
        fullName,
        email: email.trim(),
        password,
        role: 'admin',
        surnameFirstNameDobKey,
        surname: surname.trim(),
        firstName: firstName.trim(),
        dateOfBirth: dateOfBirth || null,
        countryOfBirth: countryOfBirth.trim() || null,
        sex,
        height: height ? Number(height) : null,
      });

      setCreateSuccess(`Administrator "${fullName}" created successfully.`);
      setSurname('');
      setFirstName('');
      setDateOfBirth('');
      setCountryOfBirth('');
      setSex('M');
      setHeight('');
      setEmail('');
      setPassword('');
      setAdminModalOpen(false);
      loadUsers();
    } catch (err) {
      setCreateError(
        err.response?.data?.message || 'Failed to create administrator. Please check your inputs.'
      );
    } finally {
      setCreating(false);
    }
  };

  if (!authUser) {
    return null;
  }

  const adminProfiles = users.filter((u) => u.role === 'admin');
  const playerProfiles = users.filter((u) => u.role !== 'admin');

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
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
                onClick={() => {
                  setActiveTab(item.id);
                  setCreateError('');
                  setCreateSuccess('');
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

        <div className="p-4 border-t border-slate-200/70 space-y-2.5">
          <Link
            to="/"
            className="w-full inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-[72px] bg-[#F8FAF9]/90 backdrop-blur-md border-b border-slate-200/70 px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-950">
              {activeTab === 'overview' ? 'Football Scouting Dashboard' : 'Administrators'}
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
              className="md:hidden inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-sm font-medium px-3 py-2 rounded-xl shadow-sm cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 w-full">
          {activeTab === 'overview' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
                    <span>Player Profiles</span>
                    <Users className="w-4 h-4 text-[#0B6B46]" />
                  </div>
                  <div className="mt-2 text-2xl font-bold text-slate-950">
                    {playerProfiles.length}
                  </div>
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
                    {new Set(playerProfiles.map((u) => u.countryOfBirth).filter(Boolean)).size}
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
                  <h2 className="text-base font-bold text-slate-950">Player Profiles</h2>
                </div>

                {error && (
                  <div className="m-6 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
                    {error}
                  </div>
                )}

                {loading ? (
                  <div className="p-8 text-center text-sm text-slate-500">Loading profiles...</div>
                ) : playerProfiles.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    No player profiles yet.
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
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                        {playerProfiles.map((u) => (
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
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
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

              {createSuccess && (
                <div className="mx-6 mt-4 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-[#0B6B46] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{createSuccess}</span>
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

            {createError && (
              <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
                {createError}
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
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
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
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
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
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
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
                    value={countryOfBirth}
                    onChange={(e) => setCountryOfBirth(e.target.value)}
                    placeholder="Venezuela"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Sex
                  </label>
                  <select
                    value={sex}
                    onChange={(e) => setSex(e.target.value)}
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
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
                  disabled={creating}
                  className="inline-flex items-center gap-2 bg-[#0C5F42] hover:bg-[#094D35] disabled:opacity-60 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{creating ? 'Saving...' : 'Create Administrator'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
