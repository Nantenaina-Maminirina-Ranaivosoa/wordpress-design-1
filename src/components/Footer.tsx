import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { getRandomRoute } from '../lib/navigation';

function Footer() {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <footer className="bg-slate-900 dark:bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">About Us</h3>
            <p className="text-slate-400 text-sm">
              Creating beautiful and functional web experiences for our clients worldwide.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="text-slate-400 hover:text-white w-full justify-start pl-0" onClick={() => handleNavigation('/blog')}>
                Blog
              </Button>
              <Button variant="ghost" className="text-slate-400 hover:text-white w-full justify-start pl-0" onClick={() => handleNavigation('/service/1')}>
                Services
              </Button>
              <Button variant="ghost" className="text-slate-400 hover:text-white w-full justify-start pl-0" onClick={() => handleNavigation('/portfolio/1')}>
                Portfolio
              </Button>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <div className="space-y-2 text-slate-400 text-sm">
              <p>Email: wordpress@wp.com</p>
              <p>Phone: +261 32 84 866 52</p>
              <p>Address: 123 Antananarivo, MAdagascar</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Surprise Me!</h3>
            <Button
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-lg"
              onClick={() => navigate(getRandomRoute())}
            >
              Random Page
            </Button>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
          <p>&copy; 2025 WordPress. All rights reserved. Built with react-vite.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;