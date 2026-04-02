import React from 'react';
import { useDocumentMeta } from '@/hooks';

const Blog: React.FC = () => {
  useDocumentMeta('Blog', 'Read my latest articles and blog posts');

  return (
    <div className="section-container">
      <h1 className="section-heading text-center">Blog</h1>
      <p className="text-center text-text-secondary">Page content coming soon...</p>
    </div>
  );
};

export default Blog;
