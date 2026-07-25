import { connectDB } from '../config/db.js';
import { Admin } from '../models/Admin.model.js';
import mongoose from 'mongoose';

// One-time script: `npm run seed:admin`
const run = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
    process.exit(1);
  }

  await connectDB();

  const existing = await Admin.findOne({ email: email.toLowerCase() });
  if (existing) {
    console.log(`Admin with email ${email} already exists. No action taken.`);
  } else {
    await Admin.create({ email, password });
    console.log(`Admin account created for ${email}`);
  }

  await mongoose.disconnect();
  process.exit(0);
};

run();
