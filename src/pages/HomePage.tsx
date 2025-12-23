import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { getRandomRoute, getRandomId } from '../lib/navigation';
import { blogPosts, services, portfolioItems } from '../lib/content';
import { ArrowRight, Sparkles } from 'lucide-react';

function HomePage() {
  const navigate = useNavigate();

  const handleRandomNav = () => {
    navigate(getRandomRoute());
  };

  const featuredPosts = blogPosts.slice(0, 3);
  const featuredServices = services.slice(0, 3);
  const featuredPortfolio = portfolioItems.slice(0, 2);

  return (
    <div className="bg-white dark:bg-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 dark:from-blue-950 to-purple-50 dark:to-purple-950 -z-10"></div>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              Welcome to WordPress
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              Discover amazing content, services, and projects. Click the buttons below to explore, or use the random navigation to discover something unexpected!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-lg text-white px-8 py-6 text-lg rounded-lg"
                onClick={() => navigate('/blog')}
              >
                <span>Read Our Blog</span>
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button
                variant="outline"
                className="border-2 border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 px-8 py-6 text-lg rounded-lg"
                onClick={handleRandomNav}
              >
                <Sparkles className="mr-2" size={20} />
                Surprise Me
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blog Posts */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">Latest Articles</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-12">Explore our latest thoughts and insights</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {featuredPosts.map((post) => (
              <Card
                key={post.id}
                className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer dark:bg-slate-700"
                onClick={() => navigate(`/blog/${post.id}`)}
              >
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-400 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">{post.category}</div>
                  <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white line-clamp-2">{post.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-lg text-white px-8 py-3 rounded-lg"
              onClick={() => navigate('/blog')}
            >
              View All Articles
              <ArrowRight className="ml-2" size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">Our Services</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-12">Professional services tailored to your needs</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <Card
                key={service.id}
                className="p-8 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer dark:bg-slate-800"
                onClick={() => navigate(`/service/${service.id}`)}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">{service.description}</p>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{service.price}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">Featured Work</h2>
          <p className="text-slate-600 dark:text-slate-300 mb-12">Check out some of our recent projects</p>
          
          <div className="space-y-8">
            {featuredPortfolio.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer dark:bg-slate-700"
                onClick={() => navigate(`/portfolio/${item.id}`)}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-0">
                  <div className="h-64 md:h-auto bg-gradient-to-br from-blue-400 to-purple-400 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <h3 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">{item.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm rounded-full font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-lg text-white px-8 py-3 rounded-lg"
              onClick={() => navigate(`/portfolio/${getRandomId(3)}`)}
            >
              View All Projects
              <ArrowRight className="ml-2" size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">Let's create something amazing together</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-3 text-lg rounded-lg font-semibold"
              onClick={() => navigate('/contact')}
            >
              Contact Us
            </Button>
            <Button
              className="bg-blue-500 text-white hover:bg-blue-700 border-2 border-white px-8 py-3 text-lg rounded-lg font-semibold"
              onClick={handleRandomNav}
            >
              <Sparkles className="mr-2" size={20} />
              Explore More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;