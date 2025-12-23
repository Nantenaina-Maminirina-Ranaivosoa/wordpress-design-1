import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { getBlogPost, blogPosts } from '../lib/content';
import { getRandomRoute, getRandomId } from '../lib/navigation';
import { ArrowLeft, Sparkles, Share2 } from 'lucide-react';

function BlogPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = getBlogPost(id!);

  if (!post) {
    return (
      <div className="bg-white dark:bg-slate-900 min-h-screen py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Article Not Found</h1>
          <p className="text-slate-600 dark:text-slate-300 mb-8">The article you're looking for doesn't exist.</p>
          <Button
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white"
            onClick={() => navigate('/blog')}
          >
            <ArrowLeft className="mr-2" size={16} />
            Back to Blog
          </Button>
        </div>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter(p => p.id !== post.id && p.category === post.category).slice(0, 3);

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-8 text-slate-600 dark:text-slate-300"
          onClick={() => navigate('/blog')}
        >
          <ArrowLeft className="mr-2" size={16} />
          Back to Blog
        </Button>

        {/* Article Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900 px-3 py-1 rounded-full">{post.category}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400">{post.date}</span>
          </div>
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-6">{post.title}</h1>
          <div className="flex items-center justify-between py-4 border-y border-slate-200 dark:border-slate-700">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">By {post.author}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{post.date}</p>
            </div>
            <Button
              variant="outline"
              className="dark:border-slate-700 dark:text-slate-300"
              onClick={() => navigate(getRandomRoute())}
            >
              <Sparkles className="mr-2" size={16} />
              Random
            </Button>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-12 h-96 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg overflow-hidden">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>

        {/* Article Content */}
        <article className="mb-16">
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {post.excerpt}
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed mb-6">
              {post.content}
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </article>

        {/* Share Section */}
        <div className="py-8 border-y border-slate-200 dark:border-slate-700 mb-16">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Share2 size={20} />
            Share this article
          </h3>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-lg dark:border-slate-700">Twitter</Button>
            <Button variant="outline" className="rounded-lg dark:border-slate-700">Facebook</Button>
            <Button variant="outline" className="rounded-lg dark:border-slate-700">LinkedIn</Button>
            <Button variant="outline" className="rounded-lg dark:border-slate-700">Copy Link</Button>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map(relatedPost => (
                <Card
                  key={relatedPost.id}
                  className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer dark:bg-slate-800"
                  onClick={() => navigate(`/blog/${relatedPost.id}`)}
                >
                  <div className="h-40 bg-gradient-to-br from-blue-400 to-purple-400 overflow-hidden">
                    <img src={relatedPost.image} alt={relatedPost.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">{relatedPost.category}</span>
                    <h3 className="font-bold text-slate-900 dark:text-white mt-2 line-clamp-2">{relatedPost.title}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-50 dark:from-blue-950 to-purple-50 dark:to-purple-950 p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Ready for more?</h3>
          <p className="text-slate-600 dark:text-slate-300 mb-6">Explore more articles or discover something random!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white"
              onClick={() => navigate('/blog')}
            >
              More Articles
            </Button>
            <Button
              variant="outline"
              className="dark:border-slate-700 dark:text-slate-300"
              onClick={() => navigate(getRandomRoute())}
            >
              <Sparkles className="mr-2" size={16} />
              Random Page
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogPostPage;