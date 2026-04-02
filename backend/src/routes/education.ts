import { Router, Request, Response } from 'express';
import { ResultSetHeader } from 'mysql2';
import pool from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/education - Get all education
router.get('/', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM education ORDER BY displayOrder ASC'
    );
    res.json(rows);
  } catch (error) {
    console.error('Error fetching education:', error);
    res.status(500).json({ error: 'Failed to fetch education' });
  }
});

// POST /api/education - Create new education (admin only)
router.post('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { institution, logo, degree, field, startYear, endYear, grade, location, subjects, displayOrder } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO education (institution, logo, degree, field, startYear, endYear, grade, location, subjects, displayOrder) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [institution, logo, degree, field, startYear, endYear, grade, location, JSON.stringify(subjects), displayOrder]
    );
    
    res.status(201).json({ 
      message: 'Education created successfully',
      id: result.insertId 
    });
  } catch (error) {
    console.error('Error creating education:', error);
    res.status(500).json({ error: 'Failed to create education' });
  }
});

// PUT /api/education/:id - Update education (admin only)
router.put('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { institution, logo, degree, field, startYear, endYear, grade, location, subjects, displayOrder } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE education 
       SET institution = ?, logo = ?, degree = ?, field = ?, startYear = ?, endYear = ?, 
           grade = ?, location = ?, subjects = ?, displayOrder = ?
       WHERE id = ?`,
      [institution, logo, degree, field, startYear, endYear, grade, location, JSON.stringify(subjects), displayOrder, id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Education not found' });
      return;
    }
    
    res.json({ message: 'Education updated successfully' });
  } catch (error) {
    console.error('Error updating education:', error);
    res.status(500).json({ error: 'Failed to update education' });
  }
});

// DELETE /api/education/:id - Delete education (admin only)
router.delete('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM education WHERE id = ?',
      [id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Education not found' });
      return;
    }
    
    res.json({ message: 'Education deleted successfully' });
  } catch (error) {
    console.error('Error deleting education:', error);
    res.status(500).json({ error: 'Failed to delete education' });
  }
});

export default router;
