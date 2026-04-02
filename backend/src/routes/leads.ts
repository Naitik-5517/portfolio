import { Router, Request, Response } from 'express';
import { ResultSetHeader } from 'mysql2';
import pool from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/leads - Get all leads (admin only)
router.get('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM leads ORDER BY createdAt DESC'
    );
    res.json(rows);
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
});

// PUT /api/leads/:id - Update lead status (admin only)
router.put('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // Validate status
    const validStatuses = ['new', 'contacted', 'in-progress', 'converted', 'closed'];
    if (!validStatuses.includes(status)) {
      res.status(400).json({ error: 'Invalid status value' });
      return;
    }
    
    const [result] = await pool.query<ResultSetHeader>(
      'UPDATE leads SET status = ? WHERE id = ?',
      [status, id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Lead not found' });
      return;
    }
    
    res.json({ message: 'Lead status updated successfully' });
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ error: 'Failed to update lead' });
  }
});

export default router;
