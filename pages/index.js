import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import SkillsSection from '../components/SkillsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';
import Layout, { GradientBackground } from '../components/Layout';
import SEO from '../components/SEO';
import portfolioData from '../utils/portfolio-data';

export default function Index() {
  return (
    <Layout>
      <SEO
        title={`${portfolioData.name} | ${portfolioData.title}`}
        description={`${portfolioData.tagline}. ${portfolioData.about.bio.substring(0, 150)}...`}
      />

      <Navigation name={portfolioData.name} />

      <main className="w-full">
        <HeroSection
          name={portfolioData.name}
          title={portfolioData.title}
          tagline={portfolioData.tagline}
          social={portfolioData.social}
        />

        <AboutSection
          about={portfolioData.about}
          name={portfolioData.name}
        />

        <ProjectsSection projects={portfolioData.projects} />

        <SkillsSection skills={portfolioData.skills} />

        <TestimonialsSection testimonials={portfolioData.testimonials} />

        <ContactSection
          email={portfolioData.email}
          social={portfolioData.social}
        />
      </main>

      {/* Gradient Backgrounds */}
      <GradientBackground
        variant="large"
        className="fixed top-20 opacity-40 dark:opacity-60"
      />
      <GradientBackground
        variant="small"
        className="absolute bottom-0 opacity-20 dark:opacity-10"
      />
    </Layout>
  );
}
