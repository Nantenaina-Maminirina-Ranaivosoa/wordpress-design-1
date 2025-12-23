import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { getRandomRoute } from '../lib/navigation';
import { Zap } from 'lucide-react';

function Header() {
  const navigate = useNavigate();

  const handleRandomNav = () => {
    navigate(getRandomRoute());
  };

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavigation('/')}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">W</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">WordPress</h1>
          </div>
          
          <button
            onClick={handleRandomNav}
            className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200"
            title="Navigate to a random page"
          >
            <Zap size={16} />
            <span className="text-sm font-semibold">Random</span>
          </button>
        </div>

        <nav className="flex flex-wrap gap-3">
          <Button
            variant="ghost"
            className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
            onClick={() => handleNavigation('/')}
          >
            Home
          </Button>
          <Button
            variant="ghost"
            className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
            onClick={() => handleNavigation('/blog')}
          >
            Blog
          </Button>
          <Button
            variant="ghost"
            className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
            onClick={() => handleNavigation('/about')}
          >
            About
          </Button>
          <Button
            variant="ghost"
            className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
            onClick={() => handleNavigation('/service/1')}
          >
            Services
          </Button>
          <Button
            variant="ghost"
            className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
            onClick={() => handleNavigation('/portfolio/1')}
          >
            Portfolio
          </Button>
          <Button
            variant="ghost"
            className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
            onClick={() => handleNavigation('/contact')}
          >
            Contact
          </Button>
        </nav>
      </div>
    </header>
  );
}

export default Header;