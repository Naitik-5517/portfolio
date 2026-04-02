import { Router, Request, Response } from 'express';
import { ResultSetHeader } from 'mysql2';
import pool from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/about - Get about section data
router.get('/', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<any[]>(
      'SELECT * FROM about LIMIT 1'
    );
    
    if (rows.length === 0) {
      res.status(404).json({ error: 'About section not found' });
      return;
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Error fetching about data:', error);
    res.status(500).json({ error: 'Failed to fetch about data' });
  }
});

// PUT /api/about - Update about section (admin only)
router.put('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { bio, photo, city, hobbies, tagline } = req.body;
    
    // Check if about section exists
    const [existing] = await pool.query<any[]>('SELECT id FROM about LIMIT 1');
    
    if (existing.length === 0) {
      // Insert new record
      await pool.query<ResultSetHeader>(
        'INSERT INTO about (bio, photo, city, hobbies, tagline) VALUES (?, ?, ?, ?, ?)',
        [bio, photo, city, hobbies, tagline]
      );
    } else {
      // Update existing record
      await pool.query<ResultSetHeader>(
        'UPDATE about SET bio = ?, photo = ?, city = ?, hobbies = ?, tagline = ? WHERE id = ?',
        [bio, photo, city, hobbies, tagline, existing[0].id]
      );
    }
    
    res.json({ message: 'About section updated successfully' });
  } catch (error) {
    console.error('Error updating about data:', error);
    res.status(500).json({ error: 'Failed to update about data' });
  }
});

export default router;
