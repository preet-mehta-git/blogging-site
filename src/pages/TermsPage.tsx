import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SectionBlock from '../components/ui/SectionBlock';
import AnimatedSection from '../components/ui/AnimatedSection';
import Button from '../components/ui/Button';

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <AnimatedSection>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-900 dark:text-white mb-2">
          Terms &amp; Conditions
        </h1>
        <div className="h-1 w-16 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mb-10" />
      </AnimatedSection>

      <SectionBlock title="Acceptance of Terms" delay={0.1}>
        <p>By using this website, you agree to these Terms and Conditions.</p>
      </SectionBlock>

      <SectionBlock title="Content Use" delay={0.2}>
        <ul className="space-y-2 list-none">
          {['Personal use only', 'No commercial distribution', 'Proper attribution required'].map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 py-1.5 px-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </SectionBlock>

      <SectionBlock title="User Responsibilities" delay={0.3}>
        <ul className="space-y-2 list-none">
          {['Provide accurate information', 'Respect community guidelines', 'No harmful activities'].map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 py-1.5 px-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </SectionBlock>

      <SectionBlock title="Liability" delay={0.4}>
        <p>We're not liable for third-party content or service interruptions.</p>
      </SectionBlock>

      <AnimatedSection delay={0.5} className="mt-8 text-center">
        <Link to="/">
          <Button variant="primary" size="lg">
            <ArrowLeft size={16} className="mr-2" />
            Back to Home
          </Button>
        </Link>
      </AnimatedSection>
    </div>
  );
}
