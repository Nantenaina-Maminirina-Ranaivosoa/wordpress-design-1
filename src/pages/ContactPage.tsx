import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { getRandomRoute } from '../lib/navigation';
import { Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react';

function ContactPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">Get In Touch</h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">We'd love to hear from you. Let's start a conversation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Contact Info Cards */}
          <Card className="p-8 text-center dark:bg-slate-800 hover:shadow-lg transition-shadow">
            <Mail size={40} className="text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Email</h3>
            <p className="text-slate-600 dark:text-slate-300">hello@wordpress.com</p>
          </Card>

          <Card className="p-8 text-center dark:bg-slate-800 hover:shadow-lg transition-shadow">
            <Phone size={40} className="text-purple-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Phone</h3>
            <p className="text-slate-600 dark:text-slate-300">+1 (555) 123-4567</p>
          </Card>

          <Card className="p-8 text-center dark:bg-slate-800 hover:shadow-lg transition-shadow">
            <MapPin size={40} className="text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Location</h3>
            <p className="text-slate-600 dark:text-slate-300">Tech City, TC 12345</p>
          </Card>
        </div>

        {/* Contact Form */}
        <Card className="p-8 md:p-12 mb-12 dark:bg-slate-800">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Send us a Message</h2>
          
          {submitted ? (
            <div className="bg-green-50 dark:bg-green-900 border-2 border-green-500 rounded-lg p-6 text-center">
              <p className="text-green-700 dark:text-green-300 text-lg font-semibold">Thank you for your message!</p>
              <p className="text-green-600 dark:text-green-400 mt-2">We'll get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Name</label>
                  <Input
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="dark:bg-slate-700 dark:text-white dark:border-slate-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Email</label>
                  <Input
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="dark:bg-slate-700 dark:text-white dark:border-slate-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Subject</label>
                <Input
                  name="subject"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="dark:bg-slate-700 dark:text-white dark:border-slate-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">Message</label>
                <textarea
                  name="message"
                  placeholder="Your message..."
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-md border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg py-3 text-lg font-semibold"
              >
                <Send className="mr-2" size={16} />
                Send Message
              </Button>
            </form>
          )}
        </Card>

        {/* Map Section */}
        <Card className="p-0 overflow-hidden mb-12 h-80 bg-gradient-to-br from-blue-400 to-purple-400 dark:from-blue-900 dark:to-purple-900 flex items-center justify-center">
          <div className="text-center text-white">
            <MapPin size={48} className="mx-auto mb-4" />
            <p className="text-lg">Map would go here</p>
            <p className="text-sm opacity-75">123 Web Street, Tech City</p>
          </div>
        </Card>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'What is your typical response time?', a: 'We typically respond within 24 hours during business days.' },
              { q: 'Do you offer custom solutions?', a: 'Absolutely! All our services can be customized to fit your specific needs.' },
              { q: 'What are your pricing options?', a: 'We offer flexible pricing based on project scope and requirements. Contact us for a quote.' },
              { q: 'Can we schedule a call?', a: 'Yes! Please mention your preferred time in the contact form.' }
            ].map((faq, index) => (
              <Card key={index} className="p-6 dark:bg-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{faq.q}</h3>
                <p className="text-slate-600 dark:text-slate-300">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Explore More */}
        <div className="bg-gradient-to-r from-blue-50 dark:from-blue-950 to-purple-50 dark:to-purple-950 p-12 rounded-lg text-center">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Want to explore more?</h3>
          <Button
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3"
            onClick={() => navigate(getRandomRoute())}
          >
            <Sparkles className="mr-2" size={16} />
            Random Page
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;