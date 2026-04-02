import { Router, Request, Response } from 'express';
import { ResultSetHeader } from 'mysql2';
import pool from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/testimonials - Get all testimonials
router.get('/', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM testimonials ORDER BY displayOrder ASC'
    );
    res.json(rows);
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// POST /api/testimonials - Create new testimonial (admin only)
router.post('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { clientName, clientRole, clientCompany, avatar, rating, quote, displayOrder } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO testimonials (clientName, clientRole, clientCompany, avatar, rating, quote, displayOrder) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [clientName, clientRole, clientCompany, avatar, rating, quote, displayOrder]
    );
    
    res.status(201).json({ 
      message: 'Testimonial created successfully',
      id: result.insertId 
    });
  } catch (error) {
    console.error('Error creating testimonial:', error);
    res.status(500).json({ error: 'Failed to create testimonial' });
  }
});

// PUT /api/testimonials/:id - Update testimonial (admin only)
router.put('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { clientName, clientRole, clientCompany, avatar, rating, quote, displayOrder } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE testimonials 
       SET clientName = ?, clientRole = ?, clientCompany = ?, avatar = ?, rating = ?, quote = ?, displayOrder = ?
       WHERE id = ?`,
      [clientName, clientRole, clientCompany, avatar, rating, quote, displayOrder, id]
    );
        if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Testimonial not found' });
      return;
    }
    
    res.json({ message: 'Testimonial updated successfully' });
  } catch (error) {
    console.error('Error updating testimonial:', error);
    res.status(500).json({ error: 'Failed to update testimonial' });
  }
});

// DELETE /api/testimonials/:id - Delete testimonial (admin only)
router.delete('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM testimonials WHERE id = ?',
      [id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Testimonial not found' });
      return;
    }
    
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    console.error('Error deleting testimonial:', error);
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
});

export default router;
