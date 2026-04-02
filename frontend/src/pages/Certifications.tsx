import React from 'react';
import { useDocumentMeta } from '@/hooks';

const Certifications: React.FC = () => {
  useDocumentMeta('Certifications', 'My professional certifications and credentials');

  return (
    <div className="section-container">
      <h1 className="section-heading text-center">Certifications</h1>
      <p className="text-center text-text-secondary">Page content coming soon...</p>
    </div>
  );
};

export default Certifications;
