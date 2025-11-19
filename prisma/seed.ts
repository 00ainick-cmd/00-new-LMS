import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🎮 Starting database seed...');

  // Create default channels
  const channels = [
    {
      name: 'general',
      description: 'General discussion for all crew members',
      topic: 'Welcome to the main deck! Chat about anything here.',
      isDefault: true,
    },
    {
      name: 'electrical',
      description: 'Electrical systems and wiring discussions',
      topic: 'Power systems, circuits, and electrical troubleshooting',
      isDefault: true,
    },
    {
      name: 'maintenance',
      description: 'Equipment maintenance and repairs',
      topic: 'Scheduled maintenance, repairs, and equipment status',
      isDefault: true,
    },
    {
      name: 'avionics',
      description: 'Avionics and navigation systems',
      topic: 'Flight instruments, navigation, and communication systems',
      isDefault: true,
    },
  ];

  for (const channel of channels) {
    await prisma.channel.upsert({
      where: { name: channel.name },
      update: {},
      create: channel,
    });
  }

  console.log('✅ Created default channels');

  // Create demo users
  const hashedPassword = await bcrypt.hash('password123', 10);

  const users = [
    {
      username: 'admin',
      email: 'admin@retrochat.dev',
      password: hashedPassword,
      displayName: 'System Admin',
      role: 'admin',
      status: 'online',
    },
    {
      username: 'moderator',
      email: 'mod@retrochat.dev',
      password: hashedPassword,
      displayName: 'Channel Mod',
      role: 'moderator',
      status: 'online',
    },
    {
      username: 'player1',
      email: 'player1@retrochat.dev',
      password: hashedPassword,
      displayName: 'Player One',
      role: 'user',
      status: 'online',
    },
    {
      username: 'player2',
      email: 'player2@retrochat.dev',
      password: hashedPassword,
      displayName: 'Player Two',
      role: 'user',
      status: 'away',
    },
  ];

  const createdUsers = [];
  for (const user of users) {
    const created = await prisma.user.upsert({
      where: { username: user.username },
      update: {},
      create: user,
    });
    createdUsers.push(created);
  }

  console.log('✅ Created demo users');

  // Add users to default channels
  const defaultChannels = await prisma.channel.findMany({
    where: { isDefault: true },
  });

  for (const user of createdUsers) {
    for (const channel of defaultChannels) {
      await prisma.channelMember.upsert({
        where: {
          userId_channelId: {
            userId: user.id,
            channelId: channel.id,
          },
        },
        update: {},
        create: {
          userId: user.id,
          channelId: channel.id,
        },
      });
    }

    // Create notification preferences
    await prisma.notificationPref.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
      },
    });
  }

  console.log('✅ Added users to default channels');

  // Create some sample messages
  const generalChannel = defaultChannels.find((c) => c.name === 'general');
  if (generalChannel && createdUsers.length >= 2) {
    const messages = [
      {
        content: '🎮 Welcome to RetroChat! Press START to begin your adventure!',
        userId: createdUsers[0].id,
        channelId: generalChannel.id,
      },
      {
        content: 'Hey everyone! Ready to save the world?',
        userId: createdUsers[2].id,
        channelId: generalChannel.id,
      },
      {
        content: "Let's gooo! I've been leveling up my troubleshooting skills!",
        userId: createdUsers[3].id,
        channelId: generalChannel.id,
      },
    ];

    for (const message of messages) {
      await prisma.message.create({
        data: message,
      });
    }

    console.log('✅ Created sample messages');
  }

  // Create some word filters
  const filters = [
    { word: 'spam', action: 'block' },
    { word: 'badword', action: 'replace', replacement: '****' },
  ];

  for (const filter of filters) {
    await prisma.wordFilter.upsert({
      where: { word: filter.word },
      update: {},
      create: filter,
    });
  }

  console.log('✅ Created word filters');

  console.log('🎮 Database seed completed! GAME ON!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
