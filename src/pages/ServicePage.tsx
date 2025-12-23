import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { getService, services } from '../lib/content';
import { getRandomRoute, getRandomId } from '../lib/navigation';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';

function ServicePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = getService(id!);

  if (!service) {
    return (
      <div className="bg-white dark:bg-slate-900 min-h-screen py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Service Not Found</h1>
          <Button
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="mr-2" size={16} />
            Back Home
          </Button>
        </div>
      </div>
    );
  }

  const features = [
    'Expert consultation',
    'Custom solution design',
    'Implementation & deployment',
    'Ongoing support',
    'Performance optimization',
    'Quality assurance'
  ];

  const otherServices = services.filter(s => s.id !== service.id);

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-8 text-slate-600 dark:text-slate-300"
          onClick={() => navigate('/')}
        >
          <ArrowLeft className="mr-2" size={16} />
          Back
        </Button>

        {/* Service Header */}
        <div className="text-center mb-12">
          <div className="text-8xl mb-6">{service.icon}</div>
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">{service.title}</h1>
          <p className="text-2xl text-blue-600 dark:text-blue-400 font-bold mb-4">{service.price}</p>
          <p className="text-xl text-slate-600 dark:text-slate-300">{service.description}</p>
        </div>

        {/* Service Details */}
        <Card className="p-12 mb-12 dark:bg-slate-800">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">About This Service</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
            {service.details}
          </p>

          {/* Features */}
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">What's Included</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <Check className="text-green-500 flex-shrink-0" size={24} />
                <span className="text-slate-600 dark:text-slate-300">{feature}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Process */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { number: '1', title: 'Discovery', description: 'We learn about your needs' },
              { number: '2', title: 'Planning', description: 'We create a detailed plan' },
              { number: '3', title: 'Execution', description: 'We bring it to life' },
              { number: '4', title: 'Support', description: 'We provide ongoing help' }
            ].map((step, index) => (
              <div key={index}>
                <Card className="p-6 text-center hover:shadow-lg transition-shadow dark:bg-slate-800">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-3">{step.number}</div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{step.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{step.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Card className="p-8 bg-gradient-to-r from-blue-50 dark:from-blue-950 to-purple-50 dark:to-purple-950 mb-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Ready to get started?</h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">Let's discuss how we can help you with {service.title.toLowerCase()}</p>
            <Button
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3"
              onClick={() => navigate('/contact')}
            >
              Contact Us Today
            </Button>
          </div>
        </Card>

        {/* Other Services */}
        {otherServices.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">Other Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherServices.map(otherService => (
                <Card
                  key={otherService.id}
                  className="p-8 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer dark:bg-slate-800"
                  onClick={() => navigate(`/service/${otherService.id}`)}
                >
                  <div className="text-5xl mb-4">{otherService.icon}</div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{otherService.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">{otherService.description}</p>
                  <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{otherService.price}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Random Navigation */}
        <div className="text-center py-12 border-t border-slate-200 dark:border-slate-700 mt-12">
          <p className="text-slate-600 dark:text-slate-300 mb-4">Feeling adventurous?</p>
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

export default ServicePage;