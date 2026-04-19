import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useScrollPosition from '../../hooks/useScrollPosition';

export default function ScrollToTop() {
  const scrollY = useScrollPosition();
  const isVisible = scrollY > 300;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="
            fixed bottom-6 right-6 z-50
            w-12 h-12 rounded-full
            bg-primary-500 text-white
            shadow-lg shadow-primary-500/30
            hover:bg-primary-600
            flex items-center justify-center
            cursor-pointer
            focus:outline-none focus:ring-2 focus:ring-primary-500/50
          "
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
