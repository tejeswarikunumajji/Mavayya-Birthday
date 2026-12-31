import unclePhoto from '../../swami.jpeg';
import memoryTwo from '../../m2.jpeg';
import memoryThree from '../../m3.jpeg';
import memoryFour from '../../m4.jpeg';

const GALLERY_ITEMS = [
  {
    src: unclePhoto,
    alt: 'Mavayya Portrait',
    title: 'The Man of the Hour',
    subtitle: '01 January 2027',
    objectPosition: 'center top'
  },
  {
    src: memoryThree,
    alt: 'Golden Portrait Collage of Mavayya',
    title: 'Golden Memories',
    subtitle: 'Rooted in purpose, growing in peace',
    objectPosition: 'center center'
  },
  {
    src: memoryTwo,
    alt: 'Mavayya with Family',
    title: 'Smiles & Togetherness',
    subtitle: 'Cherished moments with loved ones',
    objectPosition: 'center top'
  },
  {
    src: memoryFour,
    alt: 'Family Celebration by the Bridge',
    title: 'Family Celebration',
    subtitle: 'Forever grateful for these bonds',
    objectPosition: 'center 22%'
  }
];

export default function GallerySection() {
  return (
    <section id="gallery" className="section-wrapper">
      <div className="gallery-header reveal">
        <span className="section-eyebrow">Timeless Portraits</span>
        <h2 className="gallery-title gold-text">Memories in Gold</h2>
      </div>

      <div className="gallery-grid">
        {GALLERY_ITEMS.map((item, index) => (
          <article
            key={item.title}
            className={`gallery-card glass-panel reveal ${
              index > 0 ? `reveal-delay-${(index % 3) + 1}` : ''
            }`}
          >
            <img
              src={item.src}
              alt={item.alt}
              className="gallery-photo"
              style={{ objectPosition: item.objectPosition }}
            />
            <div className="gallery-caption">
              <h3 className="gallery-caption-title">{item.title}</h3>
              <p className="gallery-caption-sub">{item.subtitle}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
