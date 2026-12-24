import { Router } from 'express';
import {
  getMedicalCampaigns,
  createMedicalCampaign,
  updateMedicalCampaign,
} from '../controllers/medicalController.js';

const router = Router();

router.get('/', getMedicalCampaigns);
router.post('/', createMedicalCampaign);
router.put('/:id', updateMedicalCampaign);

export default router;
