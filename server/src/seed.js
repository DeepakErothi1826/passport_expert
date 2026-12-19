import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { User } from './models/User.js';
import { Application } from './models/Application.js';
import { Query } from './models/Query.js';

async function seed() {
  await connectDB(process.env.MONGODB_URI);

  const adminEmail = (process.env.ADMIN_SEED_EMAIL || 'admin@passportexpert.in').toLowerCase();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || 'Admin@2026!';

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    admin = await User.create({
      name: 'Passport Expert Admin',
      email: adminEmail,
      phone: '+919876543210',
      passwordHash,
      role: 'admin',
    });
    console.log(`Created admin user: ${adminEmail}`);
  }

  const demoEmail = 'aarav.sharma@example.com';
  let demoUser = await User.findOne({ email: demoEmail });
  if (!demoUser) {
    const passwordHash = await bcrypt.hash('Client@2026!', 12);
    demoUser = await User.create({
      name: 'Aarav Sharma',
      email: demoEmail,
      phone: '+919811223344',
      passwordHash,
      role: 'user',
    });
    console.log(`Created demo client user: ${demoEmail}`);
  }

  const sampleApps = [
    {
      trackingId: 'PE-2026-1042',
      userId: demoUser._id,
      clientName: 'Aarav Sharma',
      clientPhone: '+919811223344',
      clientEmail: demoEmail,
      serviceType: 'Passport Services (Tatkaal Renewal)',
      currentStage: 'appointment',
      notes: 'PSK Janakpuri appointment confirmed for 10:30 AM. Carry original Aadhaar, old passport, and Annexure-F.',
      adminNotes: 'Verified Annexure-F and birth proof. Fee receipt uploaded.',
      checklistStatus: [
        { label: 'Original Old Passport + Self-attested Copy', completed: true },
        { label: 'Aadhaar Card (Address & Identity Proof)', completed: true },
        { label: 'Annexure-F / Verification Certificate', completed: true },
        { label: 'PSK Biometric Appointment Attendance', completed: false },
      ],
    },
    {
      trackingId: 'PE-2026-1089',
      userId: demoUser._id,
      clientName: 'Aarav Sharma',
      clientPhone: '+919811223344',
      clientEmail: demoEmail,
      serviceType: 'Police Verification & PCC',
      currentStage: 'submitted',
      notes: 'PCC application submitted on Passport Seva portal. Local police verification scheduled.',
      adminNotes: 'Awaiting SHO clearance report.',
      checklistStatus: [
        { label: 'Valid Passport Copy', completed: true },
        { label: 'Current Address Proof', completed: true },
        { label: 'Employment / Visa Purpose Letter', completed: true },
      ],
    },
    {
      trackingId: 'PE-2026-0984',
      userId: null,
      clientName: 'Priya Nair',
      clientPhone: '+919822334455',
      clientEmail: 'priya.nair@example.com',
      serviceType: 'Marriage Certificate & Gazette Name Change',
      currentStage: 'completed',
      notes: 'Registered Marriage Certificate & Gazette Notification copy dispatched via BlueDart.',
      adminNotes: 'Case closed with client confirmation.',
      checklistStatus: [
        { label: 'Wedding Invitation & Joint Photographs', completed: true },
        { label: 'Two Witness Aadhaar & PAN Copies', completed: true },
        { label: 'SDM Office Registration Complete', completed: true },
      ],
    },
  ];

  for (const item of sampleApps) {
    await Application.updateOne(
      { trackingId: item.trackingId },
      { $setOnInsert: item },
      { upsert: true }
    );
  }

  const queryCount = await Query.countDocuments();
  if (queryCount === 0) {
    await Query.insertMany([
      {
        name: 'Rohan Verma',
        phone: '+919899112233',
        email: 'rohan.verma@example.com',
        serviceType: 'Passport Services (Fresh / Tatkaal)',
        preferredTime: 'Morning (10 AM - 1 PM)',
        message: 'Need urgent Tatkaal passport before next month travel to Singapore.',
        status: 'new',
      },
      {
        name: 'Meera Iyer',
        phone: '+919877665544',
        email: 'meera.iyer@example.com',
        serviceType: 'Birth Certificate Assistance',
        preferredTime: 'Afternoon (2 PM - 5 PM)',
        message: 'Delayed birth registration correction for 1994 certificate.',
        status: 'contacted',
      },
    ]);
  }

  console.log('Seed completed successfully.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
