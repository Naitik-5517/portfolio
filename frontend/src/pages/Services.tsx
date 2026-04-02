import React from 'react';
import { useDocumentMeta } from '@/hooks';

const Services: React.FC = () => {
  useDocumentMeta('Services', 'Professional web development services and packages');

  return (
    <div className="section-container">
      <h1 className="section-heading text-center">Services</h1>
      <p className="text-center text-text-secondary">Page content coming soon...</p>
    </div>
  );
};

export default Services;
