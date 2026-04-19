import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SectionBlock from '../components/ui/SectionBlock';
import AnimatedSection from '../components/ui/AnimatedSection';
import Button from '../components/ui/Button';

export default function DisclaimerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <AnimatedSection>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-900 dark:text-white mb-2">
          Disclaimer
        </h1>
        <div className="h-1 w-16 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mb-10" />
      </AnimatedSection>

      <SectionBlock title="Informational Purpose" delay={0.1}>
        <p>
          Content provided is for informational purposes only. We strive for accuracy but make no guarantees of
          completeness or suitability.
        </p>
      </SectionBlock>

      <SectionBlock title="Professional Advice" delay={0.15}>
        <p>
          Not a substitute for professional advice. Always consult qualified professionals before making decisions.
        </p>
      </SectionBlock>

      <SectionBlock title="External Links" delay={0.2}>
        <p>
          We don't control or endorse external websites. Not responsible for damages from their use.
        </p>
      </SectionBlock>

      <SectionBlock title="Content Updates" delay={0.25}>
        <p>
          We reserve the right to modify, update, or remove content without prior notice.
        </p>
      </SectionBlock>

      <SectionBlock title="Copyright" delay={0.3}>
        <p>All content protected by copyright laws. Unauthorized use prohibited.</p>
      </SectionBlock>

      <SectionBlock title="Liability" delay={0.35}>
        <p>
          Not liable for any direct, indirect, incidental, or consequential damages.
        </p>
      </SectionBlock>

      <AnimatedSection delay={0.4} className="mt-8 text-center">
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
