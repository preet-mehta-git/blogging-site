import type { BlogPost as BlogPostType } from '../../types';
import Card from '../ui/Card';
import AnimatedSection from '../ui/AnimatedSection';
import CommentSection from './CommentSection';

interface BlogPostProps {
  post: BlogPostType;
  index: number;
}

export default function BlogPost({ post, index }: BlogPostProps) {
  return (
    <AnimatedSection delay={index * 0.1}>
      <Card className="overflow-hidden" hover>
        <div id={post.id} className="scroll-mt-24">
          {/* Title */}
          <div className="px-6 pt-6 pb-4 sm:px-8 sm:pt-8">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
              {post.title}
            </h2>
            <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
          </div>

          {/* Content with float image */}
          <div className="px-6 pb-6 sm:px-8 sm:pb-8">
            <div className="overflow-hidden">
              <img
                src={post.imageSrc}
                alt={post.imageAlt}
                loading="lazy"
                className="
                  float-left mr-5 mb-4
                  w-full sm:w-64 md:w-72
                  rounded-xl object-cover
                  shadow-md
                  hover:scale-[1.03] transition-transform duration-500
                "
              />
              <div className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {post.content}
              </div>
            </div>

            {/* Comment Section */}
            <div className="clear-both">
              <CommentSection blogTitle={post.title} />
            </div>
          </div>
        </div>
      </Card>
    </AnimatedSection>
  );
}
