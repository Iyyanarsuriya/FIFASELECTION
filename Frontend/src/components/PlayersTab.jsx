import { useState } from 'react';
import { Plus, RotateCcw, CheckCircle2 } from 'lucide-react';
import SearchableCountrySelect from './SearchableCountrySelect';
import { createPlayer, updatePlayer } from '../api/playerApi';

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

export default function PlayersTab({
  players,
  loading,
  campaignCountry,
  setCampaignCountry,
  campaignDate,
  setCampaignDate,
  onPlayerCreated,
  onRefresh,
}) {
  const [actionMode, setActionMode] = useState('create');
  const [selectedPlayerId, setSelectedPlayerId] = useState('');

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

  const handleSubmit = async (e) => {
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
        onPlayerCreated(res.player.id);
      }

      handleClearCampaignForm();
      onRefresh();
    } catch (err) {
      setPlayerError(
        err.response?.data?.message || 'Failed to save player. Please check your inputs.'
      );
    } finally {
      setCreatingPlayer(false);
    }
  };

  return (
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

        <form onSubmit={handleSubmit} className="space-y-3.5">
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
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Sex</label>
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

        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading players...</div>
        ) : players.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">No players yet.</div>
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
    </div>
  );
}
