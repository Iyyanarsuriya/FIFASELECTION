import { useState } from 'react';
import { Search, HeartPulse, Eye, X } from 'lucide-react';

const MEDICAL_GROUPS = [
  {
    title: '1. Biometrics',
    cardClass: 'bg-amber-50/80 border-amber-200',
    titleClass: 'text-amber-800',
    fields: [
      { key: 'weight', label: 'Weight' },
      { key: 'bodyMassIndex', label: 'Body Mass Index' },
    ],
  },
  {
    title: '2. Body Composition',
    cardClass: 'bg-orange-50/80 border-orange-200',
    titleClass: 'text-orange-800',
    fields: [
      { key: 'fatMass', label: 'Fat Mass' },
      { key: 'fatFreeMass', label: 'Fat-Free Mass' },
      { key: 'muscleMass', label: 'Muscle Mass' },
      { key: 'leanMass', label: 'Lean Mass' },
      { key: 'boneMineralContent', label: 'Bone Mineral Content' },
    ],
  },
  {
    title: '3. Oximetry',
    cardClass: 'bg-sky-50/80 border-sky-200',
    titleClass: 'text-sky-800',
    fields: [
      { key: 'oxygenStructuring', label: 'Oxygen Structuring' },
      { key: 'bloodPressureIndex', label: 'Blood Pressure Index' },
      { key: 'arterialElasticity', label: 'Arterial Elasticity' },
      { key: 'arterialStiffness', label: 'Arterial Stiffness' },
      { key: 'heartRate', label: 'Heart Rate' },
      { key: 'maximumHeartRate', label: 'Maximum Heart Rate' },
      { key: 'heartRateVariability', label: 'Heart Rate Variability' },
      { key: 'respiratoryRate', label: 'Respiratory Rate' },
    ],
  },
  {
    title: '4. Hydration',
    cardClass: 'bg-cyan-50/80 border-cyan-200',
    titleClass: 'text-cyan-800',
    fields: [
      { key: 'fatFreeHydration', label: 'Fat-Free Hydration' },
      { key: 'totalWater', label: 'Total Water' },
      { key: 'intracellularWater', label: 'Intracellular Water' },
      { key: 'extracellularWater', label: 'Extracellular Water' },
    ],
  },
  {
    title: '6. Metabolism',
    cardClass: 'bg-violet-50/80 border-violet-200',
    titleClass: 'text-violet-800',
    fields: [
      { key: 'basalMetabolism', label: 'Basal Metabolism' },
      { key: 'energyRequirements', label: 'Energy Requirements' },
      { key: 'activeCellMass', label: 'Active Cell Mass' },
      { key: 'proteinMass', label: 'Protein Mass' },
    ],
  },
  {
    title: '7. Blood Pressure',
    cardClass: 'bg-rose-50/80 border-rose-200',
    titleClass: 'text-rose-800',
    fields: [
      { key: 'systolicPressure', label: 'Systolic Pressure' },
      { key: 'diastolicPressure', label: 'Diastolic Pressure' },
      { key: 'meanArterialPressure', label: 'Mean Arterial Pressure' },
    ],
  },
];

export default function AllPlayersTab({
  players,
  medicalRecords = [],
  loading,
  onOpenMedical,
}) {
  const [playerSearchQuery, setPlayerSearchQuery] = useState('');
  const [viewingPlayer, setViewingPlayer] = useState(null);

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

  const viewingMedical = viewingPlayer
    ? medicalRecords.find((m) => m.playerId === viewingPlayer.id) || null
    : null;

  return (
    <>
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
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setViewingPlayer(p)}
                          title="View full player details"
                          aria-label="View full player details"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenMedical(p.id)}
                          className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-[#0C5F42] text-[#0B6B46] hover:text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          <HeartPulse className="w-3.5 h-3.5" />
                          <span>Medical</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Full Player Details Modal */}
      {viewingPlayer && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setViewingPlayer(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#05583D] to-[#0B6B46] text-white px-6 py-5 sm:px-7 rounded-t-3xl flex items-start justify-between gap-4">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-slate-950 bg-amber-300 px-2.5 py-0.5 rounded-full mb-2">
                  Full Player Profile
                </span>
                <h3 className="text-xl font-bold text-white">
                  {viewingPlayer.surnameFirstNameDobKey}
                </h3>
                <p className="text-xs font-mono text-emerald-100 mt-0.5">
                  ID No: {viewingPlayer.idNo}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewingPlayer(null)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              {/* Level 1: Candidate & Contact Data */}
              <div className="border border-emerald-200 rounded-2xl p-4 bg-gradient-to-br from-emerald-50/80 to-teal-50/50">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B6B46] mb-3">
                  Level 1 · Candidate &amp; Contact Data
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Surname</span>
                    <span className="font-semibold text-slate-900">{viewingPlayer.surname}</span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">First Name</span>
                    <span className="font-semibold text-slate-900">{viewingPlayer.firstName}</span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Date of Birth</span>
                    <span className="font-semibold text-slate-900">
                      {viewingPlayer.dateOfBirth || '—'}
                    </span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Country of Birth</span>
                    <span className="font-semibold text-slate-900">
                      {viewingPlayer.countryOfBirth || '—'}
                    </span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Sex</span>
                    <span className="font-semibold text-slate-900">
                      {viewingPlayer.sex || '—'}
                    </span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Height</span>
                    <span className="font-semibold text-slate-900">
                      {viewingPlayer.height ? `${viewingPlayer.height} m` : '—'}
                    </span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Campaign Country</span>
                    <span className="font-semibold text-slate-900">
                      {viewingPlayer.campaignCountry || '—'}
                    </span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Campaign Date</span>
                    <span className="font-semibold text-slate-900">
                      {viewingPlayer.campaignDate || '—'}
                    </span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Email Address</span>
                    <span className="font-semibold text-slate-900">
                      {viewingPlayer.emailAddress || '—'}
                    </span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Telephone</span>
                    <span className="font-semibold text-slate-900">
                      {viewingPlayer.telephone || '—'}
                    </span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Postal Address</span>
                    <span className="font-semibold text-slate-900">
                      {viewingPlayer.postalAddress || '—'}
                    </span>
                  </div>
                  <div className="bg-white/90 border border-emerald-100 rounded-xl px-3 py-2">
                    <span className="text-slate-500 block text-[10px]">Creation/Update Date</span>
                    <span className="font-semibold text-slate-900">
                      {viewingPlayer.creationUpdateDate || '—'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Level 2: Medical Campaign Data */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    Level 2 · Medical Campaign Data
                  </h4>
                  {!viewingMedical && (
                    <button
                      type="button"
                      onClick={() => {
                        const id = viewingPlayer.id;
                        setViewingPlayer(null);
                        onOpenMedical(id);
                      }}
                      className="inline-flex items-center gap-1.5 bg-[#0C5F42] hover:bg-[#094D35] text-white text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer"
                    >
                      <HeartPulse className="w-3.5 h-3.5" />
                      <span>Add Medical Data</span>
                    </button>
                  )}
                </div>

                {!viewingMedical ? (
                  <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-4">
                    No medical campaign measurements recorded for this player yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {MEDICAL_GROUPS.map((group) => (
                      <div
                        key={group.title}
                        className={`border rounded-2xl p-3.5 ${group.cardClass}`}
                      >
                        <div className={`text-[11px] font-bold uppercase tracking-wider mb-2.5 ${group.titleClass}`}>
                          {group.title}
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                          {group.fields.map((f) => (
                            <div
                              key={f.key}
                              className="bg-white/90 border border-white rounded-xl px-3 py-2 shadow-2xs"
                            >
                              <span className="text-slate-500 block text-[10px]">
                                {f.label}
                              </span>
                              <span className="font-bold text-slate-900">
                                {viewingMedical[f.key] || '—'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setViewingPlayer(null)}
                  className="bg-[#0C5F42] hover:bg-[#094D35] text-white text-sm font-semibold px-5 py-2 rounded-xl cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
