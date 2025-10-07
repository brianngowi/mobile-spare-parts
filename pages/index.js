import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import HeroBanner from '../components/HeroBanner';
import FeatureHighlights from '../components/FeatureHighlights';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex gap-8 px-8 py-8">
        <Sidebar />
        <div className="flex-1">
          <HeroBanner />
        </div>
      </div>
      <FeatureHighlights />
    </div>
  );
}
