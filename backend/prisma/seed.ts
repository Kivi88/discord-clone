import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create demo user
  const passwordHash = await bcrypt.hash('demo1234', 12);
  
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      username: 'demo',
      discriminator: '0001',
      email: 'demo@example.com',
      passwordHash,
      status: 'ONLINE',
    },
  });

  console.log('Created demo user:', user.username);

  // Create demo server
  const server = await prisma.server.create({
    data: {
      name: 'Demo Server',
      ownerId: user.id,
      channels: {
        create: [
          { name: 'general', type: 'TEXT', position: 0 },
          { name: 'random', type: 'TEXT', position: 1 },
          { name: 'General Voice', type: 'VOICE', position: 2 },
        ],
      },
      members: {
        create: {
          userId: user.id,
        },
      },
    },
  });

  console.log('Created demo server:', server.name);
  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
