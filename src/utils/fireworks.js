import confetti from 'canvas-confetti';

const GOLD_PALETTE = ['#D4AF37', '#FCF6BA', '#BF953F', '#FFF8DC', '#E6B800', '#FFFFFF'];

export function launchCelebrationFireworks() {
  const duration = 2600;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 58,
      origin: { x: 0.05, y: 0.68 },
      colors: GOLD_PALETTE,
      scalar: 1.05
    });

    confetti({
      particleCount: 4,
      angle: 120,
      spread: 58,
      origin: { x: 0.95, y: 0.68 },
      colors: GOLD_PALETTE,
      scalar: 1.05
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  frame();

  // Aerial golden bursts
  setTimeout(() => {
    confetti({
      particleCount: 75,
      spread: 90,
      origin: { x: 0.5, y: 0.32 },
      colors: GOLD_PALETTE,
      startVelocity: 42,
      ticks: 180
    });
  }, 350);
}

export function launchGiftBurst() {
  confetti({
    particleCount: 110,
    spread: 110,
    origin: { x: 0.5, y: 0.55 },
    colors: GOLD_PALETTE,
    startVelocity: 48,
    ticks: 220,
    scalar: 1.15
  });

  setTimeout(() => {
    confetti({
      particleCount: 65,
      angle: 65,
      spread: 70,
      origin: { x: 0.22, y: 0.6 },
      colors: GOLD_PALETTE
    });
    confetti({
      particleCount: 65,
      angle: 115,
      spread: 70,
      origin: { x: 0.78, y: 0.6 },
      colors: GOLD_PALETTE
    });
  }, 260);
}
