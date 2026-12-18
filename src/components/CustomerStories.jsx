import { useMemo } from 'react';
import { Image } from './Image/Image';
import './CustomerStories.css';

import cheers from '../assets/cheers.jpg';
import aperitivo from '../assets/aperitivo.webp';
import aperitivoA from '../assets/aperitivoa.webp';
import aperitivoR from '../assets/aperitivor.webp';
import boccadasse from '../assets/boccadasse.jpg';
import boccone from '../assets/boccone.jpg';
import box from '../assets/box.jpg';
import camogli from '../assets/camogli.webp';
import delfino from '../assets/delfino.jpg';
import deliver from '../assets/deliver.jpg';
import festeggiata from '../assets/festeggiata.jpg';
import florence from '../assets/florence.webp';
import imperiale from '../assets/imperiale.png';
import linda from '../assets/Linda.webp';
import logan from '../assets/logan.webp';
import mariana from '../assets/mariana.webp';
import me from '../assets/me.webp';
import melone from '../assets/melone.webp';
import michelangelo from '../assets/michelangelo.jpg';
import nervi from '../assets/nervi.webp';
import paraggi from '../assets/paraggi.webp';
import sanfru from '../assets/sanfru.webp';
import spumante from '../assets/spumante.jpg';
import stellamaris from '../assets/stellamaris.webp';

const CUSTOMER_PHOTOS = [
  cheers,
  aperitivo,
  aperitivoA,
  aperitivoR,
  boccadasse,
  boccone,
  box,
  camogli,
  delfino,
  deliver,
  festeggiata,
  florence,
  imperiale,
  linda,
  logan,
  mariana,
  me,
  melone,
  michelangelo,
  nervi,
  paraggi,
  sanfru,
  spumante,
  stellamaris,
];

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

export function CustomerStories({ lang = 'en' }) {
  const photos = useMemo(() => shuffle(CUSTOMER_PHOTOS).slice(0, 20), []);
  const isItalian = lang === 'it';

  return (
    <section className="customer-stories" aria-labelledby="customer-stories-title">
      <div className="customer-stories__header">
        <p className="customer-stories__eyebrow">
          {isItalian ? 'Momenti Leggero' : 'Leggero Moments'}
        </p>
        <h2 className="customer-stories__title" id="customer-stories-title">
          {isItalian ? 'I nostri ospiti in mare' : 'Our guests at sea'}
        </h2>
      </div>

      <div className="customer-stories__carousel">
        <div className="customer-stories__track">
          {photos.map((src, index) => (
            <div className="customer-stories__item" key={src}>
              <Image
                src={src}
                alt={
                  isItalian
                    ? `Esperienza dei nostri ospiti ${index + 1}`
                    : `Experience of our guests ${index + 1}`
                }
                version="stories"
                ratio="9:16"
                radius="lg"
                size="full"
                shadow="md"
                autoAdvanceStories={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomerStories;
