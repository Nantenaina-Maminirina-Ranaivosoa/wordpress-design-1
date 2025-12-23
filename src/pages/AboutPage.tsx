import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { getRandomRoute } from '../lib/navigation';
import { Sparkles, Heart, Zap, Target } from 'lucide-react';

function AboutPage() {
  const navigate = useNavigate();

  const team = [
    { name: 'Sarah Johnson', role: 'Founder & CEO', emoji: '👩‍💼' },
    { name: 'Michael Chen', role: 'Lead Developer', emoji: '👨‍💻' },
    { name: 'Emma Davis', role: 'Design Lead', emoji: '👩‍🎨' },
    { name: 'James Wilson', role: 'Product Manager', emoji: '👨‍💼' },
  ];

  const values = [
    { icon: <Heart size={32} className="text-red-500" />, title: 'Passion', description: 'We love what we do and pour our heart into every project.' },
    { icon: <Zap size={32} className="text-yellow-500" />, title: 'Innovation', description: 'Always pushing boundaries and exploring new technologies.' },
    { icon: <Target size={32} className="text-blue-500" />, title: 'Excellence', description: 'Committed to delivering the highest quality work.' },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-16">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-6">About Us</h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
            We're a team of passionate designers and developers dedicated to creating beautiful, functional, and innovative web solutions. Since 2020, we've been helping businesses and individuals bring their ideas to life.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card className="p-8 dark:bg-slate-800">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Mission</h2>
            <p className="text-slate-600 dark:text-slate-300">
              To empower businesses with cutting-edge web technology and design, creating digital experiences that inspire, engage, and drive real results.
            </p>
          </Card>
          <Card className="p-8 dark:bg-slate-800">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Vision</h2>
            <p className="text-slate-600 dark:text-slate-300">
              To be the leading digital agency, known for innovation, creativity, and delivering measurable impact for our clients worldwide.
            </p>
          </Card>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-xl transition-shadow dark:bg-slate-800">
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{value.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow dark:bg-slate-800 cursor-pointer hover:scale-105 transform duration-200" onClick={() => navigate(getRandomRoute())}>
                <div className="text-5xl mb-4">{member.emoji}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{member.name}</h3>
                <p className="text-slate-600 dark:text-slate-300">{member.role}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-blue-50 dark:from-blue-950 to-purple-50 dark:to-purple-950 rounded-lg p-12 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">150+</p>
              <p className="text-slate-600 dark:text-slate-300 text-lg">Projects Delivered</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">50+</p>
              <p className="text-slate-600 dark:text-slate-300 text-lg">Happy Clients</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">4</p>
              <p className="text-slate-600 dark:text-slate-300 text-lg">Years in Business</p>
            </div>
          </div>
        </div>

        {/* Story */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Our Story</h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              Founded in 2020 by Sarah Johnson, WordPress started as a small studio with a big dream: to revolutionize how businesses approach web design and development. What began with just two passionate creators has grown into a dynamic team of ten talented professionals.
            </p>
            <p>
              Over the past four years, we've had the privilege of working with startups, small businesses, and established enterprises across various industries. Each project has taught us something new, pushing us to innovate and improve our craft.
            </p>
            <p>
              Today, we're proud of what we've accomplished, but we're even more excited about what's ahead. We continue to embrace new technologies, refine our processes, and most importantly, focus on creating real value for our clients.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-12 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Want to work with us?</h2>
          <p className="text-lg mb-8 opacity-90">Let's create something amazing together</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-3 font-semibold"
              onClick={() => navigate('/contact')}
            >
              Get in Touch
            </Button>
            <Button
              className="bg-blue-500 text-white hover:bg-blue-700 border-2 border-white px-8 py-3 font-semibold"
              onClick={() => navigate(getRandomRoute())}
            >
              <Sparkles className="mr-2" size={16} />
              Explore
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;