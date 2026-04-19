import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SectionBlock from '../components/ui/SectionBlock';
import AnimatedSection from '../components/ui/AnimatedSection';
import Button from '../components/ui/Button';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <AnimatedSection>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-900 dark:text-white mb-2">
          Privacy Policy
        </h1>
        <div className="h-1 w-16 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mb-10" />
      </AnimatedSection>

      <SectionBlock title="Information We Collect" delay={0.1}>
        <p className="mb-2">
          <strong className="text-slate-900 dark:text-white">Personal Information:</strong> Name, email address, or
          other details you provide.
        </p>
        <p>
          <strong className="text-slate-900 dark:text-white">Non-Personal Information:</strong> Browser type, IP
          address, and usage patterns.
        </p>
      </SectionBlock>

      <SectionBlock title="How We Use Information" delay={0.2}>
        <ul className="space-y-2 list-none">
          {['Personalize your experience', 'Respond to inquiries', 'Send updates (opt-in only)', 'Improve website content'].map(
            (item) => (
              <li
                key={item}
                className="flex items-center gap-3 py-1.5 px-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                {item}
              </li>
            )
          )}
        </ul>
      </SectionBlock>

      <SectionBlock title="Data Security" delay={0.3}>
        <p>
          We use industry-standard security measures including encryption and access controls.
        </p>
      </SectionBlock>

      <SectionBlock title="Your Rights" delay={0.4}>
        <ul className="space-y-2 list-none">
          {['Access your data', 'Request corrections', 'Delete information', 'Opt-out of communications'].map(
            (item) => (
              <li
                key={item}
                className="flex items-center gap-3 py-1.5 px-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                {item}
              </li>
            )
          )}
        </ul>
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
