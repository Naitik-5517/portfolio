import { Router, Request, Response } from 'express';
import { ResultSetHeader } from 'mysql2';
import pool from '../config/database';
import twilio from 'twilio';
import { Resend } from 'resend';

const router = Router();

// Initialize Twilio client only if valid credentials are provided
const twilioClient = 
  process.env.TWILIO_ACCOUNT_SID && 
  process.env.TWILIO_AUTH_TOKEN &&
  process.env.TWILIO_ACCOUNT_SID.startsWith('AC')
    ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
    : null;

// Initialize Resend client only if valid API key is provided
const resend = 
  process.env.RESEND_API_KEY && 
  process.env.RESEND_API_KEY.startsWith('re_')
    ? new Resend(process.env.RESEND_API_KEY)
    : null;

// POST /api/contact - Handle contact form submission
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, service, budget, message, source } = req.body;
    
    // Validate required fields
    if (!name || !email || !message) {
      res.status(400).json({ error: 'Name, email, and message are required' });
      return;
    }
    
    // Save lead to database using raw SQL INSERT
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO leads (name, email, phone, service, budget, message, source, status, createdAt) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 'new', NOW())`,
      [name, email, phone || null, service || null, budget || null, message, source || 'website']
    );
    
    const leadId = result.insertId;
    
    // Send WhatsApp notification via Twilio
    if (twilioClient && process.env.TWILIO_WHATSAPP_FROM && process.env.YOUR_WHATSAPP_NUMBER) {
      try {
        await twilioClient.messages.create({
          from: process.env.TWILIO_WHATSAPP_FROM,
          to: process.env.YOUR_WHATSAPP_NUMBER,
          body: `🔔 New Lead #${leadId}\n\n👤 Name: ${name}\n📧 Email: ${email}\n📱 Phone: ${phone || 'N/A'}\n💼 Service: ${service || 'N/A'}\n💰 Budget: ${budget || 'N/A'}\n\n📝 Message:\n${message}\n\n🌐 Source: ${source || 'website'}`
        });
        console.log('✅ WhatsApp notification sent');
      } catch (whatsappError) {
        console.error('❌ WhatsApp notification failed:', whatsappError);
        // Don't fail the request if WhatsApp fails
      }
    }
    
    // Send confirmation email via Resend
    if (resend) {
      try {
        await resend.emails.send({
          from: 'Portfolio <onboarding@resend.dev>', // Change this to your verified domain
          to: email,
          subject: 'Thanks for reaching out!',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #00D4FF;">Thank You, ${name}! 🎉</h2>
              <p>I've received your message and will get back to you as soon as possible.</p>
              <div style="background-color: #1A1A2E; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #00D4FF; margin-top: 0;">Your Message:</h3>
                <p style="color: #E8E8F0;">${message}</p>
              </div>
              <p>In the meantime, feel free to check out my portfolio and latest projects.</p>
              <p style="color: #888;">Best regards,<br/>Your Name</p>
            </div>
          `
        });
        console.log('✅ Confirmation email sent');
      } catch (emailError) {
        console.error('❌ Confirmation email failed:', emailError);
        // Don't fail the request if email fails
      }
    }
    
    res.status(201).json({ 
      message: 'Thank you for reaching out! I will get back to you soon.',
      leadId 
    });
  } catch (error) {
    console.error('Error processing contact form:', error);
    res.status(500).json({ error: 'Failed to process contact form' });
  }
});

export default router;
