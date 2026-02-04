import * as crypto from 'crypto';
import mongoose from 'mongoose';

const SALT = process.env.TOKEN_SALT || '968d8b95-72cd-4470-b13e-1017138d32cf';
const DB_USER = process.env.CONTRACT_APP_DB_USER;
const DB_PASSWORD = process.env.CONTRACT_APP_DB_PASSWORD;
const MONGO_URI = process.env.CONTRACT_MONGODB || 'mongodb://localhost:27017/contractApp';

function hashPassword(password: string): string {
  return crypto
    .pbkdf2Sync(password, SALT, 1000, 64, 'sha512')
    .toString('hex');
}

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  const usersCollection = mongoose.connection.collection('users');

  const existing = await usersCollection.findOne({ email: 'admin@example.com' });
  if (existing) {
    console.log('Admin user already exists, skipping.');
    await mongoose.disconnect();
    return;
  }

  await usersCollection.insertOne({
    firstName: 'Admin',
    lastName: '',
    email: 'admin',
    password: hashPassword('password'),
    status: 'active',
    permissions: {
      canViewFiles: true,
      canCreateFiles: true,
      canEditFiles: true,
      canCreateUsers: true,
      canEditUsers: true,
      canViewUsers: true,
      canCreateMasterData: true,
      canEditMasterData: true,
      canViewMasterData: true,
    },
    organizations: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  console.log('Admin user created (email: admin, password: password)');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
