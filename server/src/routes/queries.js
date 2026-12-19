import { Router } from 'express';
import { Query } from '../models/Query.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createQuerySchema } from '../utils/validators.js';
import { querySubmitLimiter } from '../middleware/rateLimiters.js';

const router = Router();

router.post(
  '/',
  querySubmitLimiter,
  asyncHandler(async (req, res) => {
    const data = createQuerySchema.parse(req.body);

    const created = await Query.create({
      name: data.name,
      phone: data.phone,
      email: data.email.toLowerCase(),
      serviceType: data.serviceType,
      preferredTime: data.preferredTime,
      message: data.message,
      status: 'new',
    });

    res.status(201).json({
      message: 'Consultation request received. Our specialist will contact you shortly.',
      referenceId: created._id,
    });
  })
);

export default router;
