import { Router, Request, Response } from 'express';
import { ResultSetHeader } from 'mysql2';
import pool from '../config/database';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/certifications - Get all certifications
router.get('/', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM certifications ORDER BY displayOrder ASC'
    );
    res.json(rows);
  } catch (error) {
    console.error('Error fetching certifications:', error);
    res.status(500).json({ error: 'Failed to fetch certifications' });
  }
});

// POST /api/certifications - Create new certification (admin only)
router.post('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { name, organization, logo, issueDate, expiryDate, credentialId, verifyUrl, tier, displayOrder } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO certifications (name, organization, logo, issueDate, expiryDate, credentialId, verifyUrl, tier, displayOrder) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, organization, logo, issueDate, expiryDate, credentialId, verifyUrl, tier, displayOrder]
    );
    
    res.status(201).json({ 
      message: 'Certification created successfully',
      id: result.insertId 
    });
  } catch (error) {
    console.error('Error creating certification:', error);
    res.status(500).json({ error: 'Failed to create certification' });
  }
});

// PUT /api/certifications/:id - Update certification (admin only)
router.put('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, organization, logo, issueDate, expiryDate, credentialId, verifyUrl, tier, displayOrder } = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE certifications 
       SET name = ?, organization = ?, logo = ?, issueDate = ?, expiryDate = ?, 
           credentialId = ?, verifyUrl = ?, tier = ?, displayOrder = ?
       WHERE id = ?`,
      [name, organization, logo, issueDate, expiryDate, credentialId, verifyUrl, tier, displayOrder, id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Certification not found' });
      return;
    }
    
    res.json({ message: 'Certification updated successfully' });
  } catch (error) {
    console.error('Error updating certification:', error);
    res.status(500).json({ error: 'Failed to update certification' });
  }
});

// DELETE /api/certifications/:id - Delete certification (admin only)
router.delete('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM certifications WHERE id = ?',
      [id]
    );
    
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Certification not found' });
      return;
    }
    
    res.json({ message: 'Certification deleted successfully' });
  } catch (error) {
    console.error('Error deleting certification:', error);
    res.status(500).json({ error: 'Failed to delete certification' });
  }
});

export default router;
