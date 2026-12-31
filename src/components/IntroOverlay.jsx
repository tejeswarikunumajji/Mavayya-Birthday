import { Sparkles } from 'lucide-react';

export default function IntroOverlay({ isOpened, onOpen }) {
  return (
    <div
      className={`intro-overlay ${isOpened ? 'is-hidden' : ''}`}
      role="dialog"
      aria-modal={!isOpened}
      aria-label="Birthday Surprise Welcome"
    >
      <div className="intro-ring" />
      <div className="intro-ring intro-ring-inner" />

      <span className="section-eyebrow">01 • 01 • 2027</span>

      <h1 className="intro-title gold-text">
        Something Special Is Waiting For You...
      </h1>

      <button
        type="button"
        className="btn-luxury"
        onClick={onOpen}
        aria-label="Open Your Surprise"
      >
        <Sparkles size={18} />
        <span>Open Your Surprise</span>
      </button>
    </div>
  );
}
