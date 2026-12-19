import { Router } from 'express';
import crypto from 'node:crypto';
import { Query } from '../models/Query.js';
import { Application } from '../models/Application.js';
import { User } from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';
import {
  assertValidObjectId,
  createApplicationSchema,
  updateApplicationSchema,
  updateQueryStatusSchema,
} from '../utils/validators.js';

const router = Router();

router.use(verifyToken, verifyAdmin);

function escapeRegex(str = '') {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function generateUniqueTrackingId() {
  const year = new Date().getFullYear();
  for (let i = 0; i < 8; i++) {
    const num = crypto.randomInt(1000, 9999);
    const candidate = `PE-${year}-${num}`;
    const exists = await Application.exists({ trackingId: candidate });
    if (!exists) return candidate;
  }
  return `PE-${year}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

router.get(
  '/stats',
  asyncHandler(async (_req, res) => {
    const [totalLeads, newLeads, totalApps, completedCases, pendingAction] = await Promise.all([
      Query.countDocuments(),
      Query.countDocuments({ status: 'new' }),
      Application.countDocuments(),
      Application.countDocuments({ currentStage: 'completed' }),
      Application.countDocuments({ currentStage: { $in: ['received', 'verification'] } }),
    ]);

    res.json({
      totalLeads,
      newLeads,
      activeApplications: totalApps - completedCases,
      completedCases,
      pendingAction,
    });
  })
);

router.get(
  '/queries',
  asyncHandler(async (req, res) => {
    const { status, search } = req.query;
    const filter = {};

    if (status && ['new', 'contacted', 'converted', 'closed'].includes(status)) {
      filter.status = status;
    }

    if (search && String(search).trim()) {
      const rx = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [
        { name: rx },
        { email: rx },
        { phone: rx },
        { serviceType: rx },
      ];
    }

    const queries = await Query.find(filter).sort({ createdAt: -1 }).limit(200);
    res.json({ queries });
  })
);

router.patch(
  '/queries/:id',
  asyncHandler(async (req, res) => {
    assertValidObjectId(req.params.id);
    const { status } = updateQueryStatusSchema.parse(req.body);

    const updated = await Query.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Consultation query not found.' });
    }

    res.json({ query: updated });
  })
);

router.get(
  '/applications',
  asyncHandler(async (req, res) => {
    const { stage, search } = req.query;
    const filter = {};

    if (
      stage &&
      ['received', 'verification', 'submitted', 'appointment', 'completed'].includes(stage)
    ) {
      filter.currentStage = stage;
    }

    if (search && String(search).trim()) {
      const rx = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [
        { trackingId: rx },
        { clientName: rx },
        { clientPhone: rx },
        { clientEmail: rx },
        { serviceType: rx },
      ];
    }

    const applications = await Application.find(filter)
      .select('+adminNotes')
      .sort({ updatedAt: -1 })
      .limit(200);

    res.json({ applications });
  })
);

router.post(
  '/applications',
  asyncHandler(async (req, res) => {
    const data = createApplicationSchema.parse(req.body);
    const trackingId = data.trackingId || (await generateUniqueTrackingId());

    let matchedUser = null;
    if (data.clientEmail) {
      matchedUser = await User.findOne({ email: data.clientEmail.toLowerCase() }).select('_id');
    }

    const app = await Application.create({
      ...data,
      trackingId,
      clientEmail: (data.clientEmail || '').toLowerCase(),
      userId: matchedUser?._id || null,
    });

    const fullApp = await Application.findById(app._id).select('+adminNotes');
    res.status(201).json({ application: fullApp });
  })
);

router.patch(
  '/applications/:id',
  asyncHandler(async (req, res) => {
    assertValidObjectId(req.params.id);
    const data = updateApplicationSchema.parse(req.body);

    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      { $set: data },
      { new: true, runValidators: true }
    ).select('+adminNotes');

    if (!updated) {
      return res.status(404).json({ message: 'Application record not found.' });
    }

    res.json({ application: updated });
  })
);

router.delete(
  '/applications/:id',
  asyncHandler(async (req, res) => {
    assertValidObjectId(req.params.id);
    const deleted = await Application.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Application record not found.' });
    }
    res.json({ message: 'Application deleted.' });
  })
);

export default router;
