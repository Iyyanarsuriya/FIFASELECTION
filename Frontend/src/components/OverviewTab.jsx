import { Users, ShieldCheck, Globe, Plus } from 'lucide-react';

export default function OverviewTab({
  players,
  adminProfiles,
  loading,
  onAddPlayer,
}) {
  return (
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
          <div className="mt-2 text-2xl font-bold text-slate-950">{adminProfiles.length}</div>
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
            onClick={onAddPlayer}
            aria-label="Add Player"
            className="inline-flex items-center justify-center w-9 h-9 bg-[#0C5F42] hover:bg-[#094D35] text-white rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading players...</div>
        ) : players.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No players yet. Click <span className="font-semibold text-[#0B6B46]">+</span> to create a player.
          </div>
        ) : (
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
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {p.creationUpdateDate || '—'}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-600 whitespace-nowrap">
                      {p.idNo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
