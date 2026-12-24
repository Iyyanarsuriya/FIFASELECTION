import { useState } from 'react';
import { Search, HeartPulse } from 'lucide-react';

export default function AllPlayersTab({ players, loading, onOpenMedical }) {
  const [playerSearchQuery, setPlayerSearchQuery] = useState('');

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

  return (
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
      ) : filteredPlayers.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-500">
          {players.length === 0 ? 'No players created yet.' : 'No players match your search.'}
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
                  <td className="px-4 py-3.5 whitespace-nowrap">{p.dateOfBirth || '—'}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">{p.countryOfBirth || '—'}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">{p.sex || '—'}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">{p.height || '—'}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">{p.campaignCountry || '—'}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">{p.emailAddress || '—'}</td>
                  <td className="px-4 py-3.5 font-mono text-xs text-slate-600 whitespace-nowrap">
                    {p.idNo}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onOpenMedical(p.id)}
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
      )}
    </div>
  );
}
