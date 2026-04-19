import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SectionBlock from '../components/ui/SectionBlock';
import AnimatedSection from '../components/ui/AnimatedSection';
import Button from '../components/ui/Button';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <AnimatedSection>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-900 dark:text-white mb-2">
          About Us
        </h1>
        <div className="h-1 w-16 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-accent-500 mb-10" />
      </AnimatedSection>

      <SectionBlock title="Who We Are" delay={0.1}>
        <p>
          Welcome to <strong className="text-slate-900 dark:text-white">Tech Insights Blog</strong>, a platform
          dedicated to exploring the latest advancements in Artificial Intelligence, Quantum Computing, and Robotics.
          We strive to break down complex concepts and provide readers with insightful, well-researched articles that
          make cutting-edge technology accessible to everyone.
        </p>
      </SectionBlock>

      <SectionBlock title="Our Mission" delay={0.2}>
        <p>
          Our mission is to educate, inspire, and spark curiosity about the future of technology. We aim to bridge the
          gap between technical knowledge and public understanding, offering in-depth analysis, expert opinions, and the
          latest news from the world of AI, quantum computing, and robotics.
        </p>
      </SectionBlock>

      <SectionBlock title="Why Follow Us?" delay={0.3}>
        <p>
          By following our blog, you'll stay updated on emerging trends, groundbreaking innovations, and ethical
          discussions in these rapidly evolving fields. Whether you're a tech enthusiast, a student, or an industry
          professional, our blog provides valuable insights tailored for all audiences.
        </p>
      </SectionBlock>

      <SectionBlock title="Join Our Community" delay={0.4}>
        <p>
          We believe that technology should be discussed, questioned, and understood by all. Join our growing community
          by engaging with our content, sharing your thoughts, and staying connected with the latest developments in AI,
          quantum computing, and robotics.
        </p>
      </SectionBlock>

      <AnimatedSection delay={0.5} className="mt-8">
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
