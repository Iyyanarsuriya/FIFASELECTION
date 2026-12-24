import MedicalCampaign from '../models/MedicalCampaign.js';
import Player from '../models/Player.js';

export async function getMedicalCampaigns(_req, res) {
  try {
    const records = await MedicalCampaign.findAll({
      order: [['createdAt', 'DESC']],
    });
    return res.status(200).json({ records });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch medical records.' });
  }
}

export async function createMedicalCampaign(req, res) {
  try {
    const { playerId, ...rest } = req.body;
    if (!playerId) {
      return res.status(400).json({ message: 'playerId is required.' });
    }

    const player = await Player.findByPk(playerId);
    if (!player) {
      return res.status(404).json({ message: 'Player not found.' });
    }

    const record = await MedicalCampaign.create({
      playerId: player.id,
      idNo: player.idNo,
      surnameFirstNameDobKey: player.surnameFirstNameDobKey,
      dateOfBirth: player.dateOfBirth,
      countryOfBirth: player.countryOfBirth,
      sex: player.sex,
      height: player.height,
      campaignCountry: player.campaignCountry || rest.campaignCountry || null,
      campaignDate: player.campaignDate || rest.campaignDate || null,
      ...rest,
    });

    return res.status(201).json({ record });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to save medical campaign.' });
  }
}

export async function updateMedicalCampaign(req, res) {
  try {
    const record = await MedicalCampaign.findByPk(req.params.id);
    if (!record) {
      return res.status(404).json({ message: 'Medical record not found.' });
    }

    await record.update(req.body);
    return res.status(200).json({ record });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update medical record.' });
  }
}
