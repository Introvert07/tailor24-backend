const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

async function seedAdmin() {
  await mongoose.connect(process.env.MONGO_URI);

  const existing = await User.findOne({ email: 'admin@tailor24.com' });
  if (existing) {
    console.log('Admin already exists');
    process.exit();
  }

  const hashed = await bcrypt.hash('admin1234', 12);
  await User.create({
    name:  'Admin',
    email: 'admin@tailor24.com',
    phone: '9999999999',
    password: hashed,
    role: 'admin',
  });

  console.log('✅ Admin user created');
  process.exit();
}

seedAdmin();