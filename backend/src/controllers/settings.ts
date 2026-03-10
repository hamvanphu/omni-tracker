import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../db/prisma';
import { getUserId } from '../middleware/auth';

export const getSettings = async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: getUserId(req) },
      select: { id: true, name: true, email: true, defaultReminderDays: true, notificationEnabled: true, createdAt: true },
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to get settings', details: error.message });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  const userId = getUserId(req);
  try {
    if (email) {
      const existing = await prisma.user.findFirst({ where: { email, NOT: { id: userId } } });
      if (existing) return res.status(409).json({ error: 'Email already in use by another account.' });
    }
    const updated = await prisma.user.update({
      where: { id: userId },
      data: { ...(name && { name }), ...(email && { email }) },
      select: { id: true, name: true, email: true },
    });
    res.json({ message: 'Profile updated', user: updated });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update profile', details: error.message });
  }
};

export const updatePreferences = async (req: Request, res: Response) => {
  const { defaultReminderDays, notificationEnabled } = req.body;
  try {
    const data: any = {};
    if (defaultReminderDays !== undefined) data.defaultReminderDays = Number(defaultReminderDays);
    if (notificationEnabled !== undefined) data.notificationEnabled = Boolean(notificationEnabled);
    const updated = await prisma.user.update({
      where: { id: getUserId(req) },
      data,
      select: { id: true, defaultReminderDays: true, notificationEnabled: true },
    });
    res.json({ message: 'Preferences updated', preferences: updated });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update preferences', details: error.message });
  }
};

export const changePassword = async (req: Request, res: Response) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) return res.status(400).json({ error: 'Both currentPassword and newPassword are required.' });
  if (newPassword.length < 6) return res.status(400).json({ error: 'New password must be at least 6 characters.' });

  try {
    const user = await prisma.user.findUnique({ where: { id: getUserId(req) } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid) return res.status(401).json({ error: 'Current password is incorrect.' });

    const hashed = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({ where: { id: getUserId(req) }, data: { password: hashed } });
    res.json({ message: 'Password changed successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to change password', details: error.message });
  }
};
