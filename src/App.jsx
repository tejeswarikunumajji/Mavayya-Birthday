import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import GoldenParticles from './components/GoldenParticles';
import IntroOverlay from './components/IntroOverlay';
import HeroSection from './components/HeroSection';
import CelebrationSection from './components/CelebrationSection';
import WishesSection from './components/WishesSection';
import GallerySection from './components/GallerySection';
import GiftSurpriseSection from './components/GiftSurpriseSection';
import FinalSection from './components/FinalSection';
import { musicEngine } from './utils/musicEngine';
import { launchCelebrationFireworks } from './utils/fireworks';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isHeroRevealed, setIsHeroRevealed] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    musicEngine.onStatusChange((playing) => {
      setIsMusicPlaying(playing);
    });

    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenSurprise = () => {
    setIsOpened(true);
    musicEngine.start();
    setIsMusicPlaying(true);

    setTimeout(() => {
      setIsHeroRevealed(true);
      launchCelebrationFireworks();
    }, 350);
  };

  const handleToggleMusic = () => {
    const playing = musicEngine.toggle();
    setIsMusicPlaying(playing);
  };

  return (
    <>
      <div className="ambient-glow" aria-hidden="true" />
      <GoldenParticles />

      <button
        type="button"
        className="music-toggle-btn"
        onClick={handleToggleMusic}
        title={musicEngine.songTitle}
        aria-label={isMusicPlaying ? 'Pause Telugu song' : 'Play Telugu song'}
      >
        {isMusicPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
        <span>{isMusicPlaying ? 'Birthday Song ♪' : 'Song Off'}</span>
        <span className={`music-bars ${isMusicPlaying ? 'playing' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <IntroOverlay isOpened={isOpened} onOpen={handleOpenSurprise} />

      <main>
        <HeroSection isRevealed={isHeroRevealed} />

        <div className="gold-divider" />
        <CelebrationSection />

        <div className="gold-divider" />
        <WishesSection />

        <div className="gold-divider" />
        <GallerySection />

        <div className="gold-divider" />
        <GiftSurpriseSection />

        <div className="gold-divider" />
        <FinalSection />
      </main>
    </>
  );
}
