import React from 'react';
import { useDocumentMeta } from '@/hooks';

const Contact: React.FC = () => {
  useDocumentMeta('Contact', 'Get in touch with me for your next project');

  return (
    <div className="section-container">
      <h1 className="section-heading text-center">Contact Me</h1>
      <p className="text-center text-text-secondary">Page content coming soon...</p>
    </div>
  );
};

export default Contact;
