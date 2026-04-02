import React from 'react';
import { useParams } from 'react-router-dom';
import { useDocumentMeta } from '@/hooks';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  useDocumentMeta(`Blog: ${slug}`, 'Read this blog post');

  return (
    <div className="section-container">
      <h1 className="section-heading text-center">Blog Post: {slug}</h1>
      <p className="text-center text-text-secondary">Page content coming soon...</p>
    </div>
  );
};

export default BlogPost;
