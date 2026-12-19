import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { Application } from '../models/Application.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { registerSchema, loginSchema } from '../utils/validators.js';
import {
  TOKEN_COOKIE_NAME,
  setAuthCookie,
  signAuthToken,
  verifyToken,
} from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiters.js';

const router = Router();

router.post(
  '/register',
  authLimiter,
  asyncHandler(async (req, res) => {
    const data = registerSchema.parse(req.body);
    const normalizedEmail = data.email.toLowerCase();

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(data.password, salt);

    const user = await User.create({
      name: data.name,
      email: normalizedEmail,
      phone: data.phone,
      passwordHash,
      role: 'user',
    });

    // Link any pre-existing applications submitted with the same email
    await Application.updateMany(
      { userId: null, clientEmail: normalizedEmail },
      { $set: { userId: user._id } }
    );

    const token = signAuthToken(user);
    setAuthCookie(res, token);

    res.status(201).json({
      user: user.toJSON(),
      token,
    });
  })
);

router.post(
  '/login',
  authLimiter,
  asyncHandler(async (req, res) => {
    const data = loginSchema.parse(req.body);
    const user = await User.findOne({ email: data.email.toLowerCase() }).select('+passwordHash');

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(data.password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signAuthToken(user);
    setAuthCookie(res, token);

    res.json({
      user: user.toJSON(),
      token,
    });
  })
);

router.post('/logout', (_req, res) => {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie(TOKEN_COOKIE_NAME, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
  });
  res.json({ message: 'Logged out successfully.' });
});

router.get(
  '/me',
  verifyToken,
  asyncHandler(async (req, res) => {
    res.json({ user: req.user.toJSON() });
  })
);

export default router;
