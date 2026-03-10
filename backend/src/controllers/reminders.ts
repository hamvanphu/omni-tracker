import { Request, Response } from 'express';
import { prisma } from '../db/prisma';
import { getUserId } from '../middleware/auth';

export const getDueReminders = async (req: Request, res: Response) => {
  try {
    const today = new Date();
    const reminders = await prisma.reminder.findMany({
      where: { isDismissed: false, scheduledDate: { lte: today }, asset: { userId: getUserId(req) } },
      include: { asset: true },
      orderBy: { scheduledDate: 'asc' },
    });
    res.json(reminders);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to retrieve due reminders' });
  }
};

export const dismissReminder = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const reminder = await prisma.reminder.findFirst({ where: { id: id as string, asset: { userId: getUserId(req) } } });
    if (!reminder) return res.status(404).json({ error: 'Reminder not found' });
    const updated = await prisma.reminder.update({ where: { id: id as string }, data: { isDismissed: true } });
    res.json({ message: 'Reminder dismissed', data: updated });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to dismiss reminder', details: error.message });
  }
};

export const snoozeReminder = async (req: Request, res: Response) => {
  const { id } = req.params;
  const days = Number(req.body.snoozeDays) || 7;
  try {
    const reminder = await prisma.reminder.findFirst({ where: { id: id as string, asset: { userId: getUserId(req) } } });
    if (!reminder) return res.status(404).json({ error: 'Reminder not found' });
    const newDate = new Date();
    newDate.setDate(newDate.getDate() + days);
    const updated = await prisma.reminder.update({ where: { id: id as string }, data: { scheduledDate: newDate, isDismissed: false, isSent: false } });
    res.json({ message: `Reminder snoozed for ${days} days`, data: updated });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to snooze reminder', details: error.message });
  }
};
