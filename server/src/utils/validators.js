import { z } from 'zod';
import { APPLICATION_STAGES } from '../models/Application.js';

const phoneRegex = /^[+]?[0-9\s-]{8,16}$/;
const objectIdRegex = /^[a-fA-F0-9]{24}$/;

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Valid email is required').max(160),
  phone: z.string().trim().regex(phoneRegex, 'Enter a valid 10-digit phone number'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password too long')
    .regex(/[A-Z]/, 'Include at least one uppercase letter')
    .regex(/[0-9]/, 'Include at least one number'),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required').max(160),
  password: z.string().min(1, 'Password is required').max(72),
});

export const createQuerySchema = z.object({
  name: z.string().trim().min(2, 'Full name is required').max(100),
  phone: z.string().trim().regex(phoneRegex, 'Enter a valid contact number'),
  email: z.string().trim().email('Valid email is required').max(160),
  serviceType: z.string().trim().min(2, 'Please select a service').max(120),
  preferredTime: z.string().trim().max(80).optional().default('Anytime (10 AM - 7 PM)'),
  message: z.string().trim().max(1000).optional().default(''),
});

export const updateQueryStatusSchema = z.object({
  status: z.enum(['new', 'contacted', 'converted', 'closed']),
});

export const createApplicationSchema = z.object({
  trackingId: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^PE-[0-9]{4}-[A-Z0-9]{4,8}$/, 'Format must be PE-YYYY-XXXX')
    .optional(),
  clientName: z.string().trim().min(2, 'Client name is required').max(100),
  clientPhone: z.string().trim().regex(phoneRegex, 'Valid phone number required'),
  clientEmail: z.string().trim().email().max(160).optional().or(z.literal('')),
  serviceType: z.string().trim().min(2, 'Service type is required').max(120),
  currentStage: z.enum(APPLICATION_STAGES).optional().default('received'),
  notes: z.string().trim().max(1000).optional(),
  adminNotes: z.string().trim().max(1000).optional(),
  checklistStatus: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(160),
        completed: z.boolean(),
      })
    )
    .max(30)
    .optional(),
});

export const updateApplicationSchema = createApplicationSchema.partial();

export const trackQuerySchema = z.object({
  q: z
    .string()
    .trim()
    .min(4, 'Enter a valid Tracking ID (e.g., PE-2026-1042), phone, or email')
    .max(160),
});

export function assertValidObjectId(id) {
  if (!objectIdRegex.test(id)) {
    const err = new Error('Invalid resource identifier');
    err.statusCode = 400;
    throw err;
  }
}
