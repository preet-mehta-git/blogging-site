import { useState, type FormEvent } from 'react';
import { MessageCircle, Send, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useLocalStorage from '../../hooks/useLocalStorage';
import { formatDate } from '../../utils/formatDate';
import type { Comment } from '../../types';

interface CommentSectionProps {
  blogTitle: string;
}

export default function CommentSection({ blogTitle }: CommentSectionProps) {
  const storageKey = `comments-${blogTitle}`;
  const [comments, setComments] = useLocalStorage<Comment[]>(storageKey, []);
  const [isOpen, setIsOpen] = useState(false);
  const [commentText, setCommentText] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;

    const newComment: Comment = {
      text: trimmed,
      date: new Date().toISOString(),
      user: 'Anonymous',
    };

    setComments((prev) => [...prev, newComment]);
    setCommentText('');
    setIsOpen(true);
  };

  return (
    <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          inline-flex items-center gap-2
          px-4 py-2 rounded-xl text-sm font-medium
          bg-slate-100 dark:bg-slate-700
          text-slate-600 dark:text-slate-300
          hover:bg-slate-200 dark:hover:bg-slate-600
          transition-all duration-200
          cursor-pointer
        "
        id={`toggle-comments-${blogTitle.slice(0, 20).replace(/\s+/g, '-')}`}
      >
        <MessageCircle size={16} />
        {isOpen ? 'Hide' : 'Show'} Comments ({comments.length})
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-4">
              {/* Comments List */}
              {comments.length > 0 && (
                <div className="space-y-3">
                  {comments.map((comment, index) => (
                    <motion.div
                      key={`${comment.date}-${index}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="
                        p-4 rounded-xl
                        bg-slate-50 dark:bg-slate-800/50
                        border-l-3 border-primary-500
                      "
                    >
                      <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed">
                        {comment.text}
                      </p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                        <User size={12} />
                        <span>{comment.user}</span>
                        <span>·</span>
                        <span>{formatDate(comment.date)}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Comment Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write your comment..."
                  required
                  rows={3}
                  className="
                    w-full px-4 py-3 rounded-xl text-sm
                    bg-white dark:bg-slate-800
                    border border-slate-200 dark:border-slate-700
                    text-slate-700 dark:text-slate-200
                    placeholder-slate-400
                    focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500
                    resize-none transition-all
                  "
                />
                <button
                  type="submit"
                  className="
                    self-end inline-flex items-center gap-2
                    px-5 py-2.5 rounded-xl text-sm font-medium
                    bg-primary-500 text-white
                    hover:bg-primary-600
                    shadow-lg shadow-primary-500/25
                    transition-all duration-200
                    active:scale-[0.98]
                    cursor-pointer
                  "
                >
                  <Send size={14} />
                  Post Comment
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
