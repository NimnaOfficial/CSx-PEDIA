import { Router } from 'express';
import {
  createRelease,
  getReleases,
  getSingleRelease,
  updateRelease,
  deleteRelease,
  toggleSaveRelease,
} from '../controllers/release.controller';
import { protect, restrictTo, optionalAuth } from '../middleware/auth.middleware';

const router = Router();

// ==========================================
// CATALOG PREVIEW (guests receive safe card previews only; users/admins receive full catalog)
// ==========================================
router.get('/', optionalAuth, getReleases);

// ==========================================
// USER PROTECTED ROUTES (Level 1 Clearance — guests blocked from full project windows)
// ==========================================
router.get('/:id', protect, getSingleRelease);
router.post('/:id/save', protect, toggleSaveRelease);

// ==========================================
// ADMIN FORGE ROUTES (Level 5 Clearance)
// ==========================================
router.post('/', protect, restrictTo('admin'), createRelease);
router.put('/:id', protect, restrictTo('admin'), updateRelease);
router.delete('/:id', protect, restrictTo('admin'), deleteRelease);

export default router;
