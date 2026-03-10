import { Router } from 'express';
import { register, login, getMe } from '../controllers/auth';
import { getAssets, createAsset, updateAsset, deleteAsset } from '../controllers/assets';
import { getDueReminders, dismissReminder, snoozeReminder } from '../controllers/reminders';
import { getSettings, updateProfile, updatePreferences, changePassword } from '../controllers/settings';
import { requireAuth } from '../middleware/auth';

const router = Router();

// ─── Public routes (no auth needed) ───
router.post('/auth/register', register);
router.post('/auth/login', login);

// ─── Protected routes (JWT required) ───
router.get('/auth/me', requireAuth, getMe);

// Assets
router.get('/assets', requireAuth, getAssets);
router.post('/assets', requireAuth, createAsset);
router.put('/assets/:id', requireAuth, updateAsset);
router.delete('/assets/:id', requireAuth, deleteAsset);

// Reminders
router.get('/reminders/due', requireAuth, getDueReminders);
router.post('/reminders/:id/dismiss', requireAuth, dismissReminder);
router.post('/reminders/:id/snooze', requireAuth, snoozeReminder);

// Settings
router.get('/settings', requireAuth, getSettings);
router.put('/settings/profile', requireAuth, updateProfile);
router.put('/settings/preferences', requireAuth, updatePreferences);
router.put('/settings/password', requireAuth, changePassword);

export default router;
