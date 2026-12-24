import { useState } from 'react';
import { Plus, X, CheckCircle2 } from 'lucide-react';
import { registerUser } from '../api/authApi';

function formatDobKey(surname, firstName, isoDate) {
  if (!surname && !firstName) return '';
  if (!isoDate) return `${surname.toUpperCase()} ${firstName}`.trim();
  const [yyyy, mm, dd] = isoDate.split('-');
  if (!yyyy || !mm || !dd) return `${surname.toUpperCase()} ${firstName}`.trim();
  return `${surname.toUpperCase()} ${firstName} ${dd}/${mm}/${yyyy}`.trim();
}

export default function AdministratorsTab({ adminProfiles, loading, onRefresh }) {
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

  const openAdminModal = () => {
    setAdminError('');
    setAdminSuccess('');
    setAdminModalOpen(true);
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
      onRefresh();
    } catch (err) {
      setAdminError(
        err.response?.data?.message || 'Failed to create administrator. Please check your inputs.'
      );
    } finally {
      setCreatingAdmin(false);
    }
  };

  return (
    <>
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
          <div className="p-8 text-center text-sm text-slate-500">Loading administrators...</div>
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
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Sex</label>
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
    </>
  );
}
