import './MoodCarousel.css';

import one from '../assets/optimized/experience-aperitivo-1280.webp';
import two from '../assets/new/2.jpg';
import three from '../assets/new/3.jpg';
import four from '../assets/new/4.jpg';
import five from '../assets/new/5.jpg';
import six from '../assets/new/6.jpg';
import seven from '../assets/new/7.jpg';
import { getLocale } from '../utils/locale';

const MOOD_IMAGES = [
  { id: 'coastline', src: one, alt: 'Aperitivo by the Ligurian coast', position: '50% 50%', scale: 1, shape: 'portrait', column: 'left', order: 1, grow: 0.9 },
  { id: 'champagne', src: two, alt: 'A glass raised by the sea at sunset', position: '55% 50%', scale: 1, shape: 'landscape', column: 'right', order: 2 },
  { id: 'celebration', src: three, alt: 'Friends celebrating together on the water', position: '50% 45%', scale: 3, shape: 'landscape', column: 'right', order: 3 },
  { id: 'bay', src: four, alt: 'A boat exploring a Ligurian bay', position: '45% 63%', scale: 5, shape: 'landscape', column: 'left', order: 4 },
  { id: 'toast', src: five, alt: 'A guest opening a bottle aboard the boat', position: '50% 50%', scale: 1, shape: 'portrait', column: 'right', order: 5 },
  { id: 'food', src: six, alt: 'Local Ligurian food served on board', position: '50% 45%', scale: 3, shape: 'portrait', column: 'left', order: 6, grow: 1.1 },
  { id: 'sunset', src: seven, alt: 'A bite enjoyed in the golden evening light', position: '50% 50%', scale: 1, shape: 'landscape', column: 'right', order: 7 }
];

function MoodImage({ image }) {
  const [positionX, positionY] = image.position.split(/\s+/).map(Number.parseFloat);
  const translateX = (50 - positionX) * (image.scale - 1);
  const translateY = (50 - positionY) * (image.scale - 1);

  return (
    <figure
      className={`mood-bento-item mood-bento-item--${image.shape}`}
      style={{ order: image.order, ...(image.grow ? { flexGrow: image.grow } : {}) }}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        style={{
          objectPosition: image.position,
          transform: `translate(${translateX}%, ${translateY}%) scale(${image.scale})`
        }}
      />
    </figure>
  );
}

export default function MoodCarousel({ lang = 'en' }) {
  const dict = getLocale(lang);
  const experience = dict.experienceCarousel?.experiences?.find((item) => item.id === '1');
  const description = dict.moodCarousel?.description || experience?.desc || '';
  const localizedImages = MOOD_IMAGES.map((image, index) => ({
    ...image,
    alt: dict.moodCarousel?.imageAlt?.[index] || image.alt,
  }));
  const leftImages = localizedImages.filter((image) => image.column === 'left');
  const rightImages = localizedImages.filter((image) => image.column === 'right');

  return (
    <section className="mood-section" aria-labelledby="mood-title">
      <article className="mood-card">
        <div className="mood-bento">
          <div className="mood-bento-column">
            {leftImages.map((image) => <MoodImage key={image.id} image={image} />)}
          </div>
          <div className="mood-bento-column">
            {rightImages.map((image) => <MoodImage key={image.id} image={image} />)}
          </div>
        </div>
        <div className="mood-card-copy">
          <h2 className="mood-title" id="mood-title">{experience?.title || 'Gourmet Sunset Cruise'}</h2>
          <p>{description}</p>
        </div>
      </article>
    </section>
  );
}
