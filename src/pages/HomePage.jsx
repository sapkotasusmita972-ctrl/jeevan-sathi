import HeroSection from '../components/home/HeroSection';
import QuickSearch from '../components/home/QuickSearch';
import FeaturedProfiles from '../components/home/FeaturedProfiles';
import HowItWorks from '../components/home/HowItWorks';
import WhyChooseUs from '../components/home/WhyChooseUs';
import SuccessStories from '../components/home/SuccessStories';
import TestimonialsSection from '../components/home/TestimonialsSection';
import MembershipPreview from '../components/home/MembershipPreview';
import FaqSection from '../components/home/FaqSection';
import NewsletterSection from '../components/home/NewsletterSection';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <QuickSearch />
      <FeaturedProfiles />
      <HowItWorks />
      <WhyChooseUs />
      <SuccessStories />
      <TestimonialsSection />
      <MembershipPreview />
      <FaqSection />
      <NewsletterSection />
    </div>
  );
}
