import { Router, Request, Response } from 'express';
import { ResultSetHeader } from 'mysql2';
import pool from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/experience - Get all experience
router.get('/', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM experience ORDER BY displayOrder ASC'
    );
    res.json(rows);
  } catch (error) {
    console.error('Error fetching experience:', error);
    res.status(500).json({ error: 'Failed to fetch experience' });
  }
});

// POST /api/experience - Create new experience (admin only)
router.post('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { company, logo, role, type, startDate, endDate, location, bullets, techTags, displayOrder } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO experience (company, logo, role, type, startDate, endDate, location, bullets, techTags, displayOrder) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [company, logo, role, type, startDate, endDate, location, JSON.stringify(bullets), JSON.stringify(techTags), displayOrder]
    );
    
    res.status(201).json({ 
      message: 'Experience created successfully',
      id: result.insertId 
    });
  } catch (error) {
    console.error('Error creating experience:', error);
    res.status(500).json({ error: 'Failed to create experience' });
  }
});

// PUT /api/experience/:id - Update experience (admin only)
router.put('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { company, logo, role, type, startDate, endDate, location, bullets, techTags, displayOrder } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE experience 
       SET company = ?, logo = ?, role = ?, type = ?, startDate = ?, endDate = ?, 
           location = ?, bullets = ?, techTags = ?, displayOrder = ?
       WHERE id = ?`,
      [company, logo, role, type, startDate, endDate, location, JSON.stringify(bullets), JSON.stringify(techTags), displayOrder, id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Experience not found' });
      return;
    }
    
    res.json({ message: 'Experience updated successfully' });
  } catch (error) {
    console.error('Error updating experience:', error);
    res.status(500).json({ error: 'Failed to update experience' });
  }
});

// DELETE /api/experience/:id - Delete experience (admin only)
router.delete('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM experience WHERE id = ?',
      [id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Experience not found' });
      return;
    }
    
    res.json({ message: 'Experience deleted successfully' });
  } catch (error) {
    console.error('Error deleting experience:', error);
    res.status(500).json({ error: 'Failed to delete experience' });
  }
});

export default router;
