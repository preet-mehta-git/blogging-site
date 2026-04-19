import { blogPosts } from '../data/blogPosts';
import BlogPost from '../components/blog/BlogPost';
import Sidebar from '../components/layout/Sidebar';
import AnimatedSection from '../components/ui/AnimatedSection';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <AnimatedSection className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Tech{' '}
          <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
            Insights
          </span>{' '}
          Blog
        </h1>
        <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Exploring the frontiers of AI, Quantum Computing, and Robotics
        </p>
        <div className="mt-4 h-1 w-24 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
      </AnimatedSection>

      {/* Content Area */}
      <div className="flex gap-8">
        {/* Blog Posts */}
        <div className="flex-1 min-w-0 space-y-8">
          {blogPosts.map((post, index) => (
            <BlogPost key={post.id} post={post} index={index} />
          ))}
        </div>

        {/* Sidebar */}
        <Sidebar />
      </div>
    </div>
  );
}
