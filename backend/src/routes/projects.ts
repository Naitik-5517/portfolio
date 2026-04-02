import { Router, Request, Response } from 'express';
import { ResultSetHeader } from 'mysql2';
import pool from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Helper function to parse techTags JSON string into array
const parseProjectTechTags = (project: any) => ({
  ...project,
  techTags: typeof project.techTags === 'string' ? JSON.parse(project.techTags) : project.techTags || []
});

// GET /api/projects - Get all projects
router.get('/', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM projects ORDER BY createdAt DESC'
    );
    const projects = (rows as any[]).map(parseProjectTechTags);
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// GET /api/projects/featured - Get featured projects
router.get('/featured', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM projects WHERE featured = true ORDER BY createdAt DESC'
    );
    const projects = (rows as any[]).map(parseProjectTechTags);
    res.json(projects);
  } catch (error) {
    console.error('Error fetching featured projects:', error);
    res.status(500).json({ error: 'Failed to fetch featured projects' });
  }
});

// GET /api/projects/:slug - Get project by slug
router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const [rows] = await pool.query<any[]>(
      'SELECT * FROM projects WHERE slug = ?',
      [slug]
    );
    
    if (rows.length === 0) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    
    res.json(parseProjectTechTags(rows[0]));
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// POST /api/projects - Create new project (admin only)
router.post('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { title, slug, description, category, techTags, thumbnail, liveUrl, githubUrl, featured } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO projects (title, slug, description, category, techTags, thumbnail, liveUrl, githubUrl, featured) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, slug, description, category, JSON.stringify(techTags), thumbnail, liveUrl, githubUrl, featured || false]
    );
    
    res.status(201).json({ 
      message: 'Project created successfully',
      id: result.insertId 
    });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// PUT /api/projects/:id - Update project (admin only)
router.put('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, slug, description, category, techTags, thumbnail, liveUrl, githubUrl, featured } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE projects 
       SET title = ?, slug = ?, description = ?, category = ?, techTags = ?, 
           thumbnail = ?, liveUrl = ?, githubUrl = ?, featured = ?
       WHERE id = ?`,
      [title, slug, description, category, JSON.stringify(techTags), thumbnail, liveUrl, githubUrl, featured, id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    
    res.json({ message: 'Project updated successfully' });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: 'Failed to update project' });
  }
});

// DELETE /api/projects/:id - Delete project (admin only)
router.delete('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM projects WHERE id = ?',
      [id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

export default router;
