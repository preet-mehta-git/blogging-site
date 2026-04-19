import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PanelRightClose, PanelRightOpen } from 'lucide-react';
import { sidebarSections } from '../../data/blogPosts';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(false);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const scrollToPost = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (isMobile) setIsOpen(false);
  };

  const sidebarContent = (
    <div className="space-y-6">
      {sidebarSections.map((section) => (
        <div key={section.title}>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            {section.title}
          </h3>
          <ul className="space-y-1">
            {section.links.map((link) => (
              <li key={link.href + link.label}>
                <button
                  onClick={() => scrollToPost(link.href)}
                  className="
                    w-full text-left px-3 py-2 rounded-lg text-sm
                    text-slate-600 dark:text-slate-300
                    hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10 dark:hover:text-primary-400
                    transition-all duration-200
                    cursor-pointer
                  "
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-24 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-2xl border border-slate-200/60 dark:border-slate-700/60 p-5 shadow-sm">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Toggle Button */}
      {isMobile && (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="
            fixed right-4 top-20 z-40
            w-10 h-10 rounded-xl
            bg-primary-500 text-white shadow-lg shadow-primary-500/30
            flex items-center justify-center
            cursor-pointer
            lg:hidden
          "
          aria-label="Toggle sidebar"
        >
          {isOpen ? <PanelRightClose size={18} /> : <PanelRightOpen size={18} />}
        </button>
      )}

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {isMobile && isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="
                fixed right-0 top-0 bottom-0 z-40
                w-80 max-w-[85vw]
                bg-white dark:bg-slate-900
                border-l border-slate-200 dark:border-slate-700
                p-6 pt-24
                overflow-y-auto
                shadow-2xl
              "
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
