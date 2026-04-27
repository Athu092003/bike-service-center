/**
 * Run this script once to create an admin user:
 *   node seed-admin.js
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const userSchema = new mongoose.Schema({
  name: String, email: { type: String, unique: true },
  password: String, phone: String,
  role: { type: String, default: 'customer' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  const existing = await User.findOne({ email: 'admin@revup.com' });
  if (existing) {
    console.log('Admin already exists:', existing.email);
    process.exit(0);
  }

  const hashed = await bcrypt.hash('admin123', 12);
  await User.create({
    name: 'RevUp Admin',
    email: 'admin@revup.com',
    password: hashed,
    phone: '+91 9272364877',
    role: 'admin'
  });

  console.log('✅ Admin user created!');
  console.log('   Email:    admin@revup.com');
  console.log('   Password: admin123');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
