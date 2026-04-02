import React from 'react';
import { useDocumentMeta } from '@/hooks';

const Experience: React.FC = () => {
  useDocumentMeta('Experience', 'My professional work experience');

  return (
    <div className="section-container">
      <h1 className="section-heading text-center">Professional Experience</h1>
      <p className="text-center text-text-secondary">Page content coming soon...</p>
    </div>
  );
};

export default Experience;
