import React from 'react';
import { useDocumentMeta } from '@/hooks';

const About: React.FC = () => {
  useDocumentMeta('About', 'Learn more about me, my skills, and my journey as a Full Stack Developer');

  return (
    <div className="section-container">
      <h1 className="section-heading text-center">About Me</h1>
      <p className="text-center text-text-secondary">Page content coming soon...</p>
    </div>
  );
};

export default About;
