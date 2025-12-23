import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { blogPosts } from '../lib/content';
import { getRandomRoute } from '../lib/navigation';
import { Search, Sparkles } from 'lucide-react';

function BlogListPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(blogPosts.map(post => post.category)));

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-2">Blog</h1>
            <p className="text-slate-600 dark:text-slate-300">Explore our articles and insights</p>
          </div>
          <Button
            className="mt-4 md:mt-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg"
            onClick={() => navigate(getRandomRoute())}
          >
            <Sparkles className="mr-2" size={16} />
            Random Page
          </Button>
        </div>

        {/* Filters */}
        <div className="mb-12 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-slate-400" size={20} />
            <Input
              placeholder="Search articles..."
              className="pl-10 py-2 dark:bg-slate-800 dark:text-white dark:border-slate-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === '' ? 'default' : 'outline'}
              className="rounded-full"
              onClick={() => setSelectedCategory('')}
            >
              All
            </Button>
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className="rounded-full"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredPosts.map(post => (
              <Card
                key={post.id}
                className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer dark:bg-slate-800"
                onClick={() => navigate(`/blog/${post.id}`)}
              >
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-400 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900 px-3 py-1 rounded-full">{post.category}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400">{post.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="text-xs text-slate-500 dark:text-slate-400">By {post.author}</div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-4">No articles found matching your criteria.</p>
            <Button
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Random Navigation */}
        <div className="text-center py-8 border-t border-slate-200 dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-300 mb-4">Feeling adventurous?</p>
          <Button
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg hover:shadow-lg"
            onClick={() => navigate(getRandomRoute())}
          >
            <Sparkles className="mr-2" size={16} />
            Surprise Me
          </Button>
        </div>
      </div>
    </div>
  );
}

export default BlogListPage;