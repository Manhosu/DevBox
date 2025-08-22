import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = express.Router();
const prisma = new PrismaClient();

// Get user's projects
router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: { userId: req.user!.id },
      orderBy: { createdAt: 'desc' }
    });

    res.json(projects);
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new project
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { name, replitUrl } = req.body;

    if (!name || !replitUrl) {
      return res.status(400).json({ error: 'Name and Replit URL are required' });
    }

    const project = await prisma.project.create({
      data: {
        name,
        replitUrl,
        userId: req.user!.id
      }
    });

    res.status(201).json(project);
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update project deploy status
router.patch('/:id/deploy', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { deployStatus } = req.body;

    const project = await prisma.project.findFirst({
      where: { id, userId: req.user!.id }
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const updatedProject = await prisma.project.update({
      where: { id },
      data: { deployStatus }
    });

    res.json(updatedProject);
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;