import { Request, Response } from 'express';
import { prisma } from '../db/prisma';
import { getUserId } from '../middleware/auth';

const VALID_CATEGORIES = ['VEHICLE', 'SUBSCRIPTION', 'SIM', 'OTHER'];

export const getAssets = async (req: Request, res: Response) => {
  const { category } = req.query;
  const whereClause: any = { userId: getUserId(req) };
  if (category) whereClause.category = category as string;
  try {
    const assets = await prisma.asset.findMany({
      where: whereClause,
      include: { vehicleDetails: true, subDetails: true, simDetails: true, reminders: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(assets);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve assets' });
  }
};

export const createAsset = async (req: Request, res: Response) => {
  const { name, category, rootExpiryDate, details, reminderDays } = req.body;
  if (!name || typeof name !== 'string' || name.trim().length === 0) return res.status(400).json({ error: 'Validation failed', details: 'Field "name" is required.' });
  if (!category || !VALID_CATEGORIES.includes(category)) return res.status(400).json({ error: 'Validation failed', details: `Category must be: ${VALID_CATEGORIES.join(', ')}` });
  if (!rootExpiryDate) return res.status(400).json({ error: 'Validation failed', details: 'Field "rootExpiryDate" is required.' });
  const parsedDate = new Date(rootExpiryDate);
  if (isNaN(parsedDate.getTime())) return res.status(400).json({ error: 'Validation failed', details: 'Invalid date format.' });

  try {
    const assetData: any = { name: name.trim(), category, userId: getUserId(req), rootExpiryDate: parsedDate, status: 'ACTIVE' };

    if (category === 'VEHICLE' && details) {
      assetData.vehicleDetails = { create: { licensePlate: details.licensePlate || null, currentOdometer: Number(details.currentOdometer) || 0, maintenanceIntervalKm: Number(details.maintenanceIntervalKm) || 0 } };
    } else if (category === 'SUBSCRIPTION' && details) {
      assetData.subDetails = { create: { billingCycle: details.billingCycle || 'MONTHLY', cost: Number(details.cost) || 0 } };
    } else if (category === 'SIM' && details) {
      assetData.simDetails = { create: { phoneNumber: details.phoneNumber || null, carrier: details.carrier || null, dataPlan: details.dataPlan || null } };
    }

    if (reminderDays && rootExpiryDate) {
      const scheduledDate = new Date(parsedDate);
      scheduledDate.setDate(scheduledDate.getDate() - Number(reminderDays));
      assetData.reminders = { create: [{ daysBefore: Number(reminderDays), scheduledDate, isSent: false, isDismissed: false }] };
    }

    const newAsset = await prisma.asset.create({ data: assetData, include: { vehicleDetails: true, subDetails: true, simDetails: true, reminders: true } });
    res.status(201).json(newAsset);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create asset', details: error.message });
  }
};

export const updateAsset = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = req.body;
  try {
    const asset = await prisma.asset.findFirst({ where: { id: id as string, userId: getUserId(req) } });
    if (!asset) return res.status(404).json({ error: 'Asset not found' });
    const updated = await prisma.asset.update({
      where: { id: id as string },
      data: { name: updates.name as string | undefined, status: updates.status as string | undefined, rootExpiryDate: updates.rootExpiryDate ? new Date(updates.rootExpiryDate as string) : undefined },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update asset', details: error.message });
  }
};

export const deleteAsset = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const asset = await prisma.asset.findFirst({ where: { id: id as string, userId: getUserId(req) } });
    if (!asset) return res.status(404).json({ error: 'Asset not found' });
    await prisma.asset.delete({ where: { id: id as string } });
    res.json({ message: 'Asset deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete asset', details: error.message });
  }
};
