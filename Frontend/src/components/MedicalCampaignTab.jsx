import { useState } from 'react';
import { Plus, RotateCcw, CheckCircle2 } from 'lucide-react';
import { createMedicalCampaign } from '../api/medicalApi';

const EMPTY_MEDICAL_FIELDS = {
  weight: '',
  bodyMassIndex: '',
  fatMass: '',
  fatFreeMass: '',
  muscleMass: '',
  leanMass: '',
  boneMineralContent: '',
  oxygenStructuring: '',
  bloodPressureIndex: '',
  arterialElasticity: '',
  arterialStiffness: '',
  heartRate: '',
  maximumHeartRate: '',
  heartRateVariability: '',
  respiratoryRate: '',
  fatFreeHydration: '',
  totalWater: '',
  intracellularWater: '',
  extracellularWater: '',
  basalMetabolism: '',
  energyRequirements: '',
  activeCellMass: '',
  proteinMass: '',
  systolicPressure: '',
  diastolicPressure: '',
  meanArterialPressure: '',
};

const MEDICAL_SECTIONS = [
  {
    title: '1. Biometrics',
    fields: [
      { key: 'weight', label: 'Weight' },
      { key: 'bodyMassIndex', label: 'Body Mass Index' },
    ],
  },
  {
    title: '2. Body Composition',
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
    fields: [
      { key: 'fatFreeHydration', label: 'Fat-Free Hydration' },
      { key: 'totalWater', label: 'Total Water' },
      { key: 'intracellularWater', label: 'Intracellular Water' },
      { key: 'extracellularWater', label: 'Extracellular Water' },
    ],
  },
  {
    title: '6. Metabolism',
    fields: [
      { key: 'basalMetabolism', label: 'Basal Metabolism' },
      { key: 'energyRequirements', label: 'Energy Requirements' },
      { key: 'activeCellMass', label: 'Active Cell Mass' },
      { key: 'proteinMass', label: 'Protein Mass' },
    ],
  },
  {
    title: '7. Blood Pressure',
    fields: [
      { key: 'systolicPressure', label: 'Systolic Pressure' },
      { key: 'diastolicPressure', label: 'Diastolic Pressure' },
      { key: 'meanArterialPressure', label: 'Mean Arterial Pressure' },
    ],
  },
];

export default function MedicalCampaignTab({
  players,
  records,
  loading,
  selectedPlayerId,
  onSelectPlayerId,
  defaultCampaignCountry,
  defaultCampaignDate,
  onRefresh,
}) {
  const [fields, setFields] = useState(EMPTY_MEDICAL_FIELDS);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const selectedPlayer = players.find((p) => p.id === selectedPlayerId) || null;
  const effectiveCampaignCountry =
    selectedPlayer?.campaignCountry || defaultCampaignCountry || '—';
  const effectiveCampaignDate =
    selectedPlayer?.campaignDate || defaultCampaignDate || '—';

  const handleFieldChange = (key, value) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  const handleClear = () => {
    setFields(EMPTY_MEDICAL_FIELDS);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedPlayerId) {
      setError('Please select a player candidate first.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        playerId: selectedPlayerId,
        campaignCountry: selectedPlayer?.campaignCountry || defaultCampaignCountry || null,
        campaignDate: selectedPlayer?.campaignDate || defaultCampaignDate || null,
        ...fields,
      };

      await createMedicalCampaign(payload);
      setSuccess(
        `Medical Campaign saved for "${selectedPlayer?.surnameFirstNameDobKey || ''}".`
      );

      setFields(EMPTY_MEDICAL_FIELDS);
      onRefresh();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save medical campaign.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-5 sm:p-6">
        <div className="mb-4 pb-4 border-b border-slate-200/80 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-950">
                Level 2 · Current Medical Campaign
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Record biometrics, body composition, oximetry, hydration, metabolism, and blood pressure for the selected player.
              </p>
            </div>

            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors cursor-pointer self-start lg:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Medical Form</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F8FAF9] border border-slate-200/70 rounded-2xl p-3.5">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Candidate (Player)
              </label>
              <select
                value={selectedPlayerId}
                onChange={(e) => onSelectPlayerId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
              >
                <option value="">Select a player...</option>
                {players.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.surnameFirstNameDobKey} ({p.idNo})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Campaign Country
              </label>
              <input
                type="text"
                readOnly
                value={effectiveCampaignCountry}
                className="w-full px-3 py-2 text-sm bg-slate-100 border border-slate-200 rounded-xl font-medium text-[#0B6B46] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Campaign Date
              </label>
              <input
                type="text"
                readOnly
                value={effectiveCampaignDate}
                className="w-full px-3 py-2 text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-700 focus:outline-none"
              />
            </div>
          </div>

          {selectedPlayer && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 bg-emerald-50/60 border border-emerald-200/70 rounded-xl px-4 py-2.5 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                  ID No.
                </span>
                <span className="font-mono font-semibold text-slate-900">
                  {selectedPlayer.idNo}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                  Date of Birth
                </span>
                <span className="font-semibold text-slate-900">
                  {selectedPlayer.dateOfBirth || '—'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                  Country of Birth
                </span>
                <span className="font-semibold text-slate-900">
                  {selectedPlayer.countryOfBirth || '—'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                  Sex
                </span>
                <span className="font-semibold text-slate-900">{selectedPlayer.sex || '—'}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-semibold">
                  Height
                </span>
                <span className="font-semibold text-slate-900">
                  {selectedPlayer.height ? `${selectedPlayer.height} m` : '—'}
                </span>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-medium text-[#0B6B46] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            {MEDICAL_SECTIONS.slice(0, 2).map((section, idx) => (
              <div
                key={section.title}
                className={`${
                  idx === 0 ? 'lg:col-span-4' : 'lg:col-span-8'
                } border border-slate-200/80 rounded-2xl p-3 bg-[#FAFBFB]`}
              >
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0B6B46] mb-2">
                  {section.title}
                </h3>
                <div
                  className={`grid gap-2.5 ${
                    idx === 0 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-5'
                  }`}
                >
                  {section.fields.map((f) => (
                    <div key={f.key}>
                      <label className="block text-[10px] font-semibold text-slate-700 mb-1 truncate">
                        {f.label}
                      </label>
                      <input
                        type="text"
                        value={fields[f.key]}
                        onChange={(e) => handleFieldChange(f.key, e.target.value)}
                        placeholder="—"
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="border border-slate-200/80 rounded-2xl p-3 bg-[#FAFBFB]">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0B6B46] mb-2">
              {MEDICAL_SECTIONS[2].title}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {MEDICAL_SECTIONS[2].fields.map((f) => (
                <div key={f.key}>
                  <label className="block text-[10px] font-semibold text-slate-700 mb-1 truncate">
                    {f.label}
                  </label>
                  <input
                    type="text"
                    value={fields[f.key]}
                    onChange={(e) => handleFieldChange(f.key, e.target.value)}
                    placeholder="—"
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-4 border border-slate-200/80 rounded-2xl p-3 bg-[#FAFBFB]">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0B6B46] mb-2">
                {MEDICAL_SECTIONS[3].title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                {MEDICAL_SECTIONS[3].fields.map((f) => (
                  <div key={f.key}>
                    <label className="block text-[10px] font-semibold text-slate-700 mb-1 truncate">
                      {f.label}
                    </label>
                    <input
                      type="text"
                      value={fields[f.key]}
                      onChange={(e) => handleFieldChange(f.key, e.target.value)}
                      placeholder="—"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 border border-slate-200/80 rounded-2xl p-3 bg-[#FAFBFB]">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0B6B46] mb-2">
                {MEDICAL_SECTIONS[4].title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                {MEDICAL_SECTIONS[4].fields.map((f) => (
                  <div key={f.key}>
                    <label className="block text-[10px] font-semibold text-slate-700 mb-1 truncate">
                      {f.label}
                    </label>
                    <input
                      type="text"
                      value={fields[f.key]}
                      onChange={(e) => handleFieldChange(f.key, e.target.value)}
                      placeholder="—"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 border border-slate-200/80 rounded-2xl p-3 bg-[#FAFBFB]">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0B6B46] mb-2">
                {MEDICAL_SECTIONS[5].title}
              </h3>
              <div className="grid grid-cols-3 lg:grid-cols-2 gap-2.5">
                {MEDICAL_SECTIONS[5].fields.map((f) => (
                  <div key={f.key}>
                    <label className="block text-[10px] font-semibold text-slate-700 mb-1 truncate">
                      {f.label}
                    </label>
                    <input
                      type="text"
                      value={fields[f.key]}
                      onChange={(e) => handleFieldChange(f.key, e.target.value)}
                      placeholder="—"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B6B46]/25 focus:border-[#0B6B46]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#0C5F42] hover:bg-[#094D35] disabled:opacity-60 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Medical Campaign'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Saved Medical Campaign Records Table */}
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-bold text-slate-950">Medical Campaign Records</h2>
            <span className="text-xs font-semibold text-[#0B6B46] bg-emerald-50 px-2.5 py-1 rounded-full">
              {records.length} Records
            </span>
          </div>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading medical records...</div>
        ) : records.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No medical campaign records yet. Select a player above and submit the form.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3 whitespace-nowrap">ID No.</th>
                  <th className="px-4 py-3 whitespace-nowrap">Candidate</th>
                  <th className="px-4 py-3 whitespace-nowrap">Campaign Country</th>
                  <th className="px-4 py-3 whitespace-nowrap">Campaign Date</th>
                  <th className="px-4 py-3 whitespace-nowrap">Weight</th>
                  <th className="px-4 py-3 whitespace-nowrap">BMI</th>
                  <th className="px-4 py-3 whitespace-nowrap">Fat Mass</th>
                  <th className="px-4 py-3 whitespace-nowrap">Muscle Mass</th>
                  <th className="px-4 py-3 whitespace-nowrap">Heart Rate</th>
                  <th className="px-4 py-3 whitespace-nowrap">BP (Sys/Dia)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {records.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap">
                      {r.idNo}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                      {r.surnameFirstNameDobKey}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{r.campaignCountry || '—'}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{r.campaignDate || '—'}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{r.weight || '—'}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{r.bodyMassIndex || '—'}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{r.fatMass || '—'}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{r.muscleMass || '—'}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{r.heartRate || '—'}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {r.systolicPressure || '—'} / {r.diastolicPressure || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
