import express from 'express';
import {
  getMLRecommendations,
  trainML,
  simulateWithML,
  learnFromResult,
  generateMLSchedule,
  getMLAnalysis
} from '../controllers/mlController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/recommendations', getMLRecommendations);
router.post('/train', trainML);
router.post('/simulate', simulateWithML);
router.post('/learn', learnFromResult);
router.post('/generate-schedule', generateMLSchedule);
router.get('/analysis', getMLAnalysis);

export default router;

