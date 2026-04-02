import React from 'react';
import { useDocumentMeta } from '@/hooks';

const Skills: React.FC = () => {
  useDocumentMeta('Skills', 'My technical skills and expertise');

  return (
    <div className="section-container">
      <h1 className="section-heading text-center">Skills</h1>
      <p className="text-center text-text-secondary">Page content coming soon...</p>
    </div>
  );
};

export default Skills;
