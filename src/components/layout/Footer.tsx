import { motion } from 'framer-motion';
import facebookIcon from '../../assets/images/facebook_icon.webp';
import xIcon from '../../assets/images/x_icon.webp';
import instagramIcon from '../../assets/images/instagram_icon.webp';

const socialLinks = [
  { href: 'https://www.facebook.com/profile.php?id=61566902733844', icon: facebookIcon, label: 'Facebook' },
  { href: 'https://x.com/Preet_Mehta_0', icon: xIcon, label: 'X (Twitter)' },
  { href: 'https://www.instagram.com/preetmehta2711/', icon: instagramIcon, label: 'Instagram' },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="
        bg-slate-900 dark:bg-slate-950
        text-slate-300
        border-t border-slate-800
        mt-auto
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center gap-5">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} Tech Insights Blog | All Rights Reserved
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  w-10 h-10 rounded-full
                  bg-slate-800 hover:bg-primary-500
                  flex items-center justify-center
                  transition-all duration-300
                  hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/25
                "
                aria-label={social.label}
              >
                <img
                  src={social.icon}
                  alt={social.label}
                  className="w-5 h-5 object-contain opacity-60 group-hover:opacity-100 transition-opacity"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
