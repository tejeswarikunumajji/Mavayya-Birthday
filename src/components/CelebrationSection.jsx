import { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { launchCelebrationFireworks } from '../utils/fireworks';

export default function CelebrationSection() {
  const sectionRef = useRef(null);
  const hasFiredRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasFiredRef.current) {
            hasFiredRef.current = true;
            launchCelebrationFireworks();
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="celebration"
      ref={sectionRef}
      className="section-wrapper celebration-section"
    >
      <div className="reveal">
        <span className="section-eyebrow">The Grand Milestone</span>
      </div>

      <h2 className="celebration-title gold-text reveal reveal-delay-1">
        HAPPY BIRTHDAY MAVAYYA
      </h2>

      <div className="reveal reveal-delay-2">
        <div className="date-pill glass-panel">01 • 01 • 2027</div>
      </div>

      <div className="celebration-actions reveal reveal-delay-3">
        <button
          type="button"
          className="btn-outline-gold"
          onClick={launchCelebrationFireworks}
        >
          <Sparkles size={16} />
          <span>Launch Golden Fireworks</span>
        </button>
      </div>
    </section>
  );
}
