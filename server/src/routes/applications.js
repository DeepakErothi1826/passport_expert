import { Router } from 'express';
import { Application } from '../models/Application.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { trackQuerySchema } from '../utils/validators.js';
import { verifyToken } from '../middleware/auth.js';
import { trackLimiter } from '../middleware/rateLimiters.js';

const router = Router();

function maskName(fullName = '') {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 0) return 'Applicant';
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

router.get(
  '/track',
  trackLimiter,
  asyncHandler(async (req, res) => {
    const { q } = trackQuerySchema.parse(req.query);
    const cleaned = q.trim();
    const digitsOnly = cleaned.replace(/\D/g, '');

    let filter;
    if (/^PE-/i.test(cleaned)) {
      filter = { trackingId: cleaned.toUpperCase() };
    } else if (cleaned.includes('@')) {
      filter = { clientEmail: cleaned.toLowerCase() };
    } else if (digitsOnly.length >= 8) {
      const tail = digitsOnly.slice(-10);
      filter = { clientPhone: { $regex: `${escapeRegex(tail)}$` } };
    } else {
      filter = { trackingId: cleaned.toUpperCase() };
    }

    const apps = await Application.find(filter)
      .sort({ updatedAt: -1 })
      .limit(5)
      .lean();

    if (!apps.length) {
      return res.status(404).json({
        message: 'No application found matching that Tracking ID, phone number, or email.',
      });
    }

    const results = apps.map((app) => ({
      trackingId: app.trackingId,
      applicant: maskName(app.clientName),
      serviceType: app.serviceType,
      currentStage: app.currentStage,
      notes: app.notes,
      checklistStatus: app.checklistStatus || [],
      updatedAt: app.updatedAt,
      createdAt: app.createdAt,
    }));

    res.json({ results });
  })
);

router.get(
  '/my',
  verifyToken,
  asyncHandler(async (req, res) => {
    const digits = (req.user.phone || '').replace(/\D/g, '').slice(-10);
    const orConditions = [{ userId: req.user._id }, { clientEmail: req.user.email }];
    if (digits.length >= 8) {
      orConditions.push({ clientPhone: { $regex: `${escapeRegex(digits)}$` } });
    }

    const applications = await Application.find({ $or: orConditions })
      .sort({ updatedAt: -1 })
      .lean();

    res.json({ applications });
  })
);

export default router;
