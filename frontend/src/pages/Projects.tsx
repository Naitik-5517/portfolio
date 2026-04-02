import React from 'react';
import { useDocumentMeta } from '@/hooks';

const Projects: React.FC = () => {
  useDocumentMeta('Projects', 'Browse my portfolio of web development projects');

  return (
    <div className="section-container">
      <h1 className="section-heading text-center">Projects</h1>
      <p className="text-center text-text-secondary">Page content coming soon...</p>
    </div>
  );
};

export default Projects;
