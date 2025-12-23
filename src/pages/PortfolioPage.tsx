import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { getPortfolioItem, portfolioItems } from "../lib/content";
import { getRandomRoute } from "../lib/navigation";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";

function PortfolioPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = getPortfolioItem(id!);

  if (!item) {
    return (
      <div className="bg-white dark:bg-slate-900 min-h-screen py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Project Not Found
          </h1>
          <Button
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="mr-2" size={16} />
            Back Home
          </Button>
        </div>
      </div>
    );
  }

  const otherProjects = portfolioItems.filter((p) => p.id !== item.id);

  const challenges = [
    "Complex data visualization requirements",
    "Real-time synchronization across platforms",
    "High performance under load",
    "Seamless user experience",
  ];

  const results = [
    "Increased user engagement by 300%",
    "Reduced load times by 60%",
    "Improved conversion rate by 45%",
    "99.9% uptime maintained",
  ];

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-8 text-slate-600 dark:text-slate-300"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="mr-2" size={16} />
          Back
        </Button>

        {/* Project Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">
            {item.title}
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-6">
            {item.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full font-semibold text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-12 h-96 rounded-lg overflow-hidden shadow-xl">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Project Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <Card className="p-8 dark:bg-slate-800">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Project Overview
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              {item.details}
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              This project required a comprehensive approach to both frontend
              and backend development, with careful attention to user experience
              and performance optimization.
            </p>
          </Card>

          <Card className="p-8 dark:bg-slate-800">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Technologies Used
            </h3>
            <div className="space-y-3">
              {item.tags.map((tag) => (
                <div key={tag} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-slate-600 dark:text-slate-300">
                    {tag}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Challenges & Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Challenges
            </h3>
            <div className="space-y-3">
              {challenges.map((challenge, index) => (
                <Card key={index} className="p-4 dark:bg-slate-800 flex gap-3">
                  <div className="text-2xl">⚡</div>
                  <p className="text-slate-600 dark:text-slate-300">
                    {challenge}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Results & Impact
            </h3>
            <div className="space-y-3">
              {results.map((result, index) => (
                <Card key={index} className="p-4 dark:bg-slate-800 flex gap-3">
                  <div className="text-2xl">✨</div>
                  <p className="text-slate-600 dark:text-slate-300">{result}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <Card className="p-8 bg-gradient-to-r from-blue-50 dark:from-blue-950 to-purple-50 dark:to-purple-950 mb-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Ready for your project?
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Let's create something amazing together
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 flex items-center justify-center"
                onClick={() => navigate("/contact")}
              >
                <ExternalLink className="mr-2" size={16} />
                Start a Project
              </Button>
              <Button
                variant="outline"
                className="border-2 border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400 px-8 py-3"
                onClick={() => navigate("/portfolio/1")}
              >
                View All Projects
              </Button>
            </div>
          </div>
        </Card>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Other Projects
            </h2>
            <div className="space-y-8">
              {otherProjects.map((project) => (
                <Card
                  key={project.id}
                  className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer dark:bg-slate-800"
                  onClick={() => navigate(`/portfolio/${project.id}`)}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-0">
                    <div className="h-64 md:h-auto bg-gradient-to-br from-blue-400 to-purple-400 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 mb-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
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
          </div>
        )}

        {/* Random Navigation */}
        <div className="text-center py-12 border-t border-slate-200 dark:border-slate-700 mt-12">
          <p className="text-slate-600 dark:text-slate-300 mb-4">
            Feeling adventurous?
          </p>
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

export default PortfolioPage;
