import OpeningSection from './components/OpeningSection';
import IntroSection from './components/IntroSection';

export default function App() {
  return (
    <main className="min-h-screen bg-BackgroundGradient text-IvoryWhite">
      {/* Halaman 1: Opening dengan Animasi Orbit Komet */}
      <OpeningSection />

      {/* Halaman 2: Intro & 3D Flip Name Card */}
      <IntroSection />
    </main>
  );
}
