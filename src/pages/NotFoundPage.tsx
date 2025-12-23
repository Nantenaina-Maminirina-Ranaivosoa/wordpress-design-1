import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { getRandomRoute } from '../lib/navigation';
import { Sparkles } from 'lucide-react';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen flex items-center justify-center py-12">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <div className="text-9xl font-bold text-blue-600 dark:text-blue-400 mb-4">404</div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Page Not Found</h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
          Oops! The page you're looking for doesn't exist. But don't worry, you can navigate to any of our pages or let randomness guide you!
        </p>

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 text-lg"
              onClick={() => navigate('/')}
            >
              Go to Home
            </Button>
            <Button
              variant="outline"
              className="border-2 border-blue-500 text-blue-600 dark:text-blue-400 px-8 py-3 text-lg dark:border-blue-400"
              onClick={() => navigate(getRandomRoute())}
            >
              <Sparkles className="mr-2" size={20} />
              Random Page
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-8">
            <Button variant="ghost" onClick={() => navigate('/blog')} className="text-slate-600 dark:text-slate-300">
              Blog
            </Button>
            <Button variant="ghost" onClick={() => navigate('/about')} className="text-slate-600 dark:text-slate-300">
              About
            </Button>
            <Button variant="ghost" onClick={() => navigate('/service/1')} className="text-slate-600 dark:text-slate-300">
              Services
            </Button>
            <Button variant="ghost" onClick={() => navigate('/portfolio/1')} className="text-slate-600 dark:text-slate-300">
              Portfolio
            </Button>
            <Button variant="ghost" onClick={() => navigate('/contact')} className="text-slate-600 dark:text-slate-300">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;