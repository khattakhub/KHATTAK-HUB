
import React from 'react';
// FIX: Replaced NavLink with Link for v5 compatibility as no active styling is needed.
import { Link } from 'react-router-dom';
import { GithubIcon, TwitterIcon, LinkedinIcon, TerminalIcon } from './IconComponents';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-secondary text-brand-gray">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
             <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl mb-4">
              <TerminalIcon className="h-8 w-8 text-brand-accent" />
              <span>InnovateX</span>
            </Link>
            <p className="text-sm">Creating the next generation of web tools and games.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-brand-light tracking-wider uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/tools" className="text-base hover:text-white transition-colors">Tools</Link></li>
              <li><Link to="/games" className="text-base hover:text-white transition-colors">Games</Link></li>
              <li><Link to="/future" className="text-base hover:text-white transition-colors">Future</Link></li>
            </ul>
          </div>
          <div>
             <h3 className="text-sm font-semibold text-brand-light tracking-wider uppercase">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-base hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-base hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-brand-light tracking-wider uppercase">Connect</h3>
            <div className="flex mt-4 space-x-6">
              <a href="#" className="hover:text-white transition-colors"><span className="sr-only">Twitter</span><TwitterIcon className="h-6 w-6" /></a>
              <a href="#" className="hover:text-white transition-colors"><span className="sr-only">GitHub</span><GithubIcon className="h-6 w-6" /></a>
              <a href="#" className="hover:text-white transition-colors"><span className="sr-only">LinkedIn</span><LinkedinIcon className="h-6 w-6" /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center">
          <p className="text-base">&copy; {new Date().getFullYear()} InnovateX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
