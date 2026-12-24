import Player from '../models/Player.js';

function formatDobKey(surname, firstName, isoDate) {
  if (!isoDate) return `${surname.toUpperCase()} ${firstName}`.trim();
  const [yyyy, mm, dd] = isoDate.split('-');
  if (!yyyy || !mm || !dd) return `${surname.toUpperCase()} ${firstName}`.trim();
  return `${surname.toUpperCase()} ${firstName} ${dd}/${mm}/${yyyy}`;
}

function generateIdNo() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}_${pad(now.getMonth() + 1)}_${pad(now.getDate())}_${pad(
    now.getHours()
  )}_${pad(now.getMinutes())}_${pad(now.getSeconds())}`;
}

export async function createPlayer(req, res) {
  try {
    const {
      surnameFirstNameDobKey: customKey,
      surname,
      firstName,
      dateOfBirth,
      countryOfBirth,
      sex,
      height,
      emailAddress,
      telephone,
      postalAddress,
      creationUpdateDate: customCreationDate,
      campaignCountry,
      campaignDate,
      idNo: customIdNo,
    } = req.body;

    if (!surname || !firstName) {
      return res.status(400).json({ message: 'Surname and First Name are required.' });
    }

    const cleanSurname = surname.trim();
    const cleanFirstName = firstName.trim();
    const surnameFirstNameDobKey =
      customKey?.trim() || formatDobKey(cleanSurname, cleanFirstName, dateOfBirth);
    const creationUpdateDate = customCreationDate || new Date().toISOString().slice(0, 10);
    const idNo = customIdNo?.trim() || generateIdNo();

    const player = await Player.create({
      surnameFirstNameDobKey,
      surname: cleanSurname,
      firstName: cleanFirstName,
      dateOfBirth: dateOfBirth || null,
      countryOfBirth: countryOfBirth?.trim() || null,
      sex: sex || null,
      height: height ? Number(height) : null,
      emailAddress: emailAddress?.trim() || null,
      telephone: telephone?.trim() || null,
      postalAddress: postalAddress?.trim() || null,
      creationUpdateDate,
      campaignCountry: campaignCountry?.trim() || null,
      campaignDate: campaignDate || null,
      idNo,
    });

    return res.status(201).json({ player });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to create player.' });
  }
}

export async function getPlayers(_req, res) {
  try {
    const players = await Player.findAll({
      order: [['createdAt', 'DESC']],
    });
    return res.status(200).json({ players });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch players.' });
  }
}

export async function updatePlayer(req, res) {
  try {
    const player = await Player.findByPk(req.params.id);
    if (!player) {
      return res.status(404).json({ message: 'Player not found.' });
    }

    const {
      surnameFirstNameDobKey: customKey,
      surname,
      firstName,
      dateOfBirth,
      countryOfBirth,
      sex,
      height,
      emailAddress,
      telephone,
      postalAddress,
      creationUpdateDate,
      campaignCountry,
      campaignDate,
    } = req.body;

    const cleanSurname = (surname ?? player.surname).trim();
    const cleanFirstName = (firstName ?? player.firstName).trim();
    const nextDob = dateOfBirth !== undefined ? dateOfBirth : player.dateOfBirth;

    await player.update({
      surnameFirstNameDobKey:
        customKey?.trim() || formatDobKey(cleanSurname, cleanFirstName, nextDob),
      surname: cleanSurname,
      firstName: cleanFirstName,
      dateOfBirth: nextDob || null,
      countryOfBirth:
        countryOfBirth !== undefined ? countryOfBirth?.trim() || null : player.countryOfBirth,
      sex: sex !== undefined ? sex || null : player.sex,
      height: height !== undefined ? (height ? Number(height) : null) : player.height,
      emailAddress:
        emailAddress !== undefined ? emailAddress?.trim() || null : player.emailAddress,
      telephone: telephone !== undefined ? telephone?.trim() || null : player.telephone,
      postalAddress:
        postalAddress !== undefined ? postalAddress?.trim() || null : player.postalAddress,
      creationUpdateDate: creationUpdateDate || new Date().toISOString().slice(0, 10),
      campaignCountry:
        campaignCountry !== undefined ? campaignCountry?.trim() || null : player.campaignCountry,
      campaignDate: campaignDate !== undefined ? campaignDate || null : player.campaignDate,
    });

    return res.status(200).json({ player });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update player.' });
  }
}
