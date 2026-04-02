import { Router, Request, Response } from 'express';
import { ResultSetHeader } from 'mysql2';
import pool from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/skills - Get all skills
router.get('/', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM skills ORDER BY displayOrder ASC'
    );
    res.json(rows);
  } catch (error) {
    console.error('Error fetching skills:', error);
    res.status(500).json({ error: 'Failed to fetch skills' });
  }
});

// POST /api/skills - Create new skill (admin only)
router.post('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { name, logo, category, percentage, displayOrder } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO skills (name, logo, category, percentage, displayOrder) VALUES (?, ?, ?, ?, ?)',
      [name, logo, category, percentage, displayOrder]
    );
    
    res.status(201).json({ 
      message: 'Skill created successfully',
      id: result.insertId 
    });
  } catch (error) {
    console.error('Error creating skill:', error);
    res.status(500).json({ error: 'Failed to create skill' });
  }
});

// PUT /api/skills/:id - Update skill (admin only)
router.put('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, logo, category, percentage, displayOrder } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      'UPDATE skills SET name = ?, logo = ?, category = ?, percentage = ?, displayOrder = ? WHERE id = ?',
      [name, logo, category, percentage, displayOrder, id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Skill not found' });
      return;
    }
    
    res.json({ message: 'Skill updated successfully' });
  } catch (error) {
    console.error('Error updating skill:', error);
    res.status(500).json({ error: 'Failed to update skill' });
  }
});

// DELETE /api/skills/:id - Delete skill (admin only)
router.delete('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM skills WHERE id = ?',
      [id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Skill not found' });
      return;
    }
    
    res.json({ message: 'Skill deleted successfully' });
  } catch (error) {
    console.error('Error deleting skill:', error);
    res.status(500).json({ error: 'Failed to delete skill' });
  }
});

export default router;
