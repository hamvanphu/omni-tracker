import cron from 'node-cron';
import { prisma } from '../db/prisma';

export const startCronJobs = () => {
  // Run every hour at minute 0 (production-friendly)
  // For development, change to '*/5 * * * *' for every 5 minutes
  cron.schedule('0 * * * *', async () => {
    console.log('[Cron Job] Checking for expirations and generating reminders...');

    try {
      const now = new Date();
      const in14Days = new Date(now);
      in14Days.setDate(in14Days.getDate() + 14);

      // Find assets expiring within the next 14 days
      const expiringSoon = await prisma.asset.findMany({
        where: {
          rootExpiryDate: {
            lte: in14Days,
            gte: now,
          },
          status: 'ACTIVE',
        },
      });

      console.log(`[Cron Job] Found ${expiringSoon.length} assets expiring soon.`);

      for (const item of expiringSoon) {
        await prisma.asset.update({
          where: { id: item.id },
          data: { status: 'EXPIRING' },
        });
      }

      // Mark expired assets
      const expired = await prisma.asset.findMany({
        where: {
          rootExpiryDate: { lt: now },
          status: { not: 'EXPIRED' },
        },
      });

      for (const item of expired) {
        await prisma.asset.update({
          where: { id: item.id },
          data: { status: 'EXPIRED' },
        });
      }

      if (expired.length > 0) {
        console.log(`[Cron Job] Marked ${expired.length} assets as EXPIRED.`);
      }
    } catch (e) {
      console.error('[Cron Job] Error:', e);
    }
  });

  console.log('[Cron Job] Scheduled: runs every hour at minute 0.');
};
