import { ArrowDown } from 'lucide-react';
import unclePhoto from '../../swami.jpeg';

export default function HeroSection({ isRevealed }) {
  const scrollToCelebration = () => {
    const el = document.getElementById('celebration');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="section-wrapper hero-section">
      <div className="hero-grid">
        <div>
          <span className="section-eyebrow">A Celebration of You</span>
          <h1 className="hero-heading gold-text">Today Is All About You!</h1>
          <p className="hero-subtext">
            A golden tribute crafted with love, gratitude, and admiration for an
            extraordinary uncle whose presence brightens every gathering.
          </p>
          <button
            type="button"
            className="btn-outline-gold"
            onClick={scrollToCelebration}
          >
            <span>Begin the Celebration</span>
            <ArrowDown size={16} />
          </button>
        </div>

        <div className="portrait-stage">
          <div className="portrait-halo" />
          <div className={`portrait-frame ${isRevealed ? 'revealed' : ''}`}>
            <div className="portrait-inner">
              <img
                src={unclePhoto}
                alt="Portrait of Mavayya"
                className="portrait-img"
              />
              <div className="portrait-vignette" />
              <div className="portrait-badge">Mavayya • 2027</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
