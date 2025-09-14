
import React from 'react';
import Button from '../components/Button';

const FutureToolsPage: React.FC = () => {
  return (
    <div className="animate-fade-in-up text-center">
      <h1 className="text-4xl font-extrabold mb-4">The Future is Bright</h1>
      <p className="text-lg text-brand-gray max-w-2xl mx-auto mb-12">
        We're constantly working on new and exciting tools. Here's a sneak peek at what's coming soon.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {['AI Content Generator', 'Real-time Collaboration Whiteboard', 'Advanced SEO Analyzer'].map((toolName, index) => (
          <div key={index} className="bg-brand-secondary p-8 rounded-lg border-2 border-dashed border-brand-gray">
            <h3 className="text-xl font-bold text-white">{toolName}</h3>
            <p className="text-brand-gray mt-2">Coming Soon...</p>
          </div>
        ))}
      </div>

      <div className="max-w-xl mx-auto bg-brand-secondary p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Be the First to Know</h2>
        <p className="text-brand-gray mb-6">
          Subscribe to our newsletter and we'll notify you as soon as these tools are launched.
        </p>
        <form className="flex flex-col sm:flex-row gap-4">
          <input 
            type="email" 
            placeholder="Enter your email"
            className="flex-grow bg-brand-primary border-brand-secondary rounded-md p-3 focus:ring-brand-accent focus:border-brand-accent"
          />
          <Button type="submit">Subscribe</Button>
        </form>
      </div>
    </div>
  );
};

export default FutureToolsPage;
