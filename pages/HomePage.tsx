
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../contexts/AppContext';
import ToolCard from '../components/ToolCard';
import GameCard from '../components/GameCard';
import Button from '../components/Button';

const HomePage: React.FC = () => {
  const { tools, games } = useAppData();
  const navigate = useNavigate();

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="text-center py-20 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
          Powerful Web Tools & <span className="text-brand-accent">Engaging Games</span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-brand-gray mb-8">
          InnovateX delivers a suite of high-quality, free-to-use web utilities and fun, browser-based games designed for everyone.
        </p>
        <div className="flex justify-center gap-4">
          <Button onClick={() => navigate('/tools')}>Explore Tools</Button>
          <Button variant="secondary" onClick={() => navigate('/games')}>Play Games</Button>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <h2 className="text-3xl font-bold text-center mb-10">Featured Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.slice(0, 3).map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Featured Games */}
      <section className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <h2 className="text-3xl font-bold text-center mb-10">Featured Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {games.slice(0, 4).map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-brand-secondary rounded-lg p-10 grid md:grid-cols-2 gap-10 items-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-brand-gray">
            Our mission is to build intuitive, powerful, and accessible digital experiences. We believe in the power of technology to solve problems, spark creativity, and provide entertainment, and we are committed to delivering high-quality products that are free and open to everyone.
          </p>
        </div>
         <div>
          <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
          <p className="text-brand-gray">
            We envision a web where useful tools and quality entertainment are just a click away, without barriers. Our goal is to become a go-to resource for developers, designers, and casual users alike, constantly innovating and expanding our offerings.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
        <h2 className="text-3xl font-bold text-center mb-10">Get In Touch</h2>
        <form className="space-y-6 bg-brand-secondary p-8 rounded-lg">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-brand-light">Name</label>
            <input type="text" id="name" className="mt-1 block w-full bg-brand-primary border-brand-secondary rounded-md p-3 focus:ring-brand-accent focus:border-brand-accent" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-brand-light">Email</label>
            <input type="email" id="email" className="mt-1 block w-full bg-brand-primary border-brand-secondary rounded-md p-3 focus:ring-brand-accent focus:border-brand-accent" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-brand-light">Message</label>
            <textarea id="message" rows={4} className="mt-1 block w-full bg-brand-primary border-brand-secondary rounded-md p-3 focus:ring-brand-accent focus:border-brand-accent"></textarea>
          </div>
          <div className="text-center">
            <Button type="submit">Send Message</Button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default HomePage;
