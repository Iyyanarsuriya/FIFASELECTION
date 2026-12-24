import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, User, ArrowLeft, Users, ShieldCheck, Calendar, Video } from 'lucide-react';
import { BrandLogo } from '../components/Navbar';
import { fetchUsers } from '../api/authApi';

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

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authUser || !localStorage.getItem('talentflow_token')) {
      navigate('/', { replace: true });
      return;
    }

    fetchUsers()
      .then((data) => {
        setUsers(data.users || []);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Unable to load users from backend.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [authUser, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('talentflow_token');
    localStorage.removeItem('talentflow_user');
    navigate('/', { replace: true });
  };

  if (!authUser) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9] text-slate-900">
      <header className="sticky top-0 z-40 bg-[#F8FAF9]/90 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
          <Link to="/" className="focus:outline-none">
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-3">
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
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6B46] hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-[28px] sm:text-[32px] font-extrabold tracking-tight text-slate-950">
              Football Scouting Dashboard
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage registered profiles, verified football talent, and trial invitations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span>Registered Users</span>
              <Users className="w-4 h-4 text-[#0B6B46]" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-950">{users.length}</div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span>Verified Profiles</span>
              <ShieldCheck className="w-4 h-4 text-[#0B6B46]" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-950">95</div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span>Match Reels</span>
              <Video className="w-4 h-4 text-[#0B6B46]" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-950">8</div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span>Active Trials</span>
              <Calendar className="w-4 h-4 text-[#0B6B46]" />
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-950">4</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-950">Database Profiles (`fifaSelection`)</h2>
            <span className="text-xs font-medium text-[#0B6B46] bg-emerald-50 px-2.5 py-1 rounded-full">
              Role: {authUser.role}
            </span>
          </div>

          {error && (
            <div className="m-6 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {loading ? (
            <div className="p-8 text-center text-sm text-slate-500">Loading profiles...</div>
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
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-5 py-3.5 font-medium text-slate-900 whitespace-nowrap">
                        {u.surnameFirstNameDobKey || '—'}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">{u.surname || '—'}</td>
                      <td className="px-5 py-3.5 whitespace-nowrap">{u.firstName || '—'}</td>
                      <td className="px-5 py-3.5 whitespace-nowrap">{u.dateOfBirth || '—'}</td>
                      <td className="px-5 py-3.5 whitespace-nowrap">{u.countryOfBirth || '—'}</td>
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
      </main>
    </div>
  );
}
