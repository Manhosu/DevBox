import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = express.Router();
const prisma = new PrismaClient();

// Get all tools
router.get('/', async (req, res) => {
  try {
    const tools = await prisma.tool.findMany();
    res.json(tools);
  } catch (error) {
    console.error('Get tools error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user's favorite tools
router.get('/favorites', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const userTools = await prisma.userTool.findMany({
      where: { userId: req.user!.id },
      include: { tool: true }
    });

    const favoriteTools = userTools.map(ut => ut.tool);
    res.json(favoriteTools);
  } catch (error) {
    console.error('Get favorite tools error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Toggle favorite tool
router.post('/favorites/:toolId', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { toolId } = req.params;
    const userId = req.user!.id;

    // Check if already favorited
    const existing = await prisma.userTool.findUnique({
      where: { 
        userId_toolId: { userId, toolId }
      }
    });

    if (existing) {
      // Remove from favorites
      await prisma.userTool.delete({
        where: { userId_toolId: { userId, toolId } }
      });
      res.json({ message: 'Removed from favorites', favorited: false });
    } else {
      // Add to favorites
      await prisma.userTool.create({
        data: { userId, toolId }
      });
      res.json({ message: 'Added to favorites', favorited: true });
    }
  } catch (error) {
    console.error('Toggle favorite error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;