import { useState } from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { launchGiftBurst } from '../utils/fireworks';

export default function GiftSurpriseSection() {
  const [isGiftOpen, setIsGiftOpen] = useState(false);

  const handleOpenGift = () => {
    setIsGiftOpen(true);
    launchGiftBurst();
  };

  return (
    <section id="surprise" className="section-wrapper gift-section">
      <div className="reveal">
        <span className="section-eyebrow">A Special Surprise</span>
        <h2 className="gallery-title gold-text">Unwrap Your Birthday Gift</h2>
        <p
          style={{
            color: 'var(--text-muted)',
            marginTop: '0.75rem',
            fontSize: '0.98rem'
          }}
        >
          {isGiftOpen
            ? 'Your golden surprise has been unlocked!'
            : 'Tap the golden gift box below to reveal your special message'}
        </p>
      </div>

      <div className="gift-stage reveal reveal-delay-1">
        <button
          type="button"
          className={`gift-box-btn ${isGiftOpen ? 'is-open' : ''}`}
          onClick={handleOpenGift}
          aria-label="Open Golden Birthday Gift Box"
        >
          <div className="gift-aura" />
          <div className="gift-bow" />
          <div className="gift-lid" />
          <div className="gift-base" />
        </button>

        {!isGiftOpen ? (
          <button
            type="button"
            className="btn-outline-gold"
            onClick={handleOpenGift}
          >
            <Gift size={16} />
            <span>Tap to Open Gift</span>
          </button>
        ) : (
          <div className="gift-reveal-card glass-panel">
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--gold-light)',
                fontSize: '0.8rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginBottom: '1rem'
              }}
            >
              <Sparkles size={16} />
              <span>For You, Mavayya</span>
            </div>
            <p className="wishes-text" style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.65rem)' }}>
              Thank you for being a constant pillar of warmth, wisdom, and
              strength in our family. May 2027 reward you with abundant joy,
              radiant health, and unforgettable milestones!
            </p>
            <div style={{ marginTop: '1.5rem' }}>
              <button
                type="button"
                className="btn-outline-gold"
                onClick={launchGiftBurst}
              >
                <Sparkles size={15} />
                <span>Celebrate Again</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
