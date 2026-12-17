import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import ConferencesPreview from '../components/ConferencesPreview';
import BlogPreview from '../components/BlogPreview';
import PublicationPreview from '../components/PublicationPreview';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Hero />
        <PublicationPreview />
        <BlogPreview />
        <ConferencesPreview />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
