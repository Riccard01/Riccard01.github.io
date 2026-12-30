import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Image from '../components/Image/Image';
import RelatedExperiences from '../components/RelatedExperiences/RelatedExperiences';
import { getLocale } from '../utils/locale';
import camogliImg from '../assets/optimized/experience-aperitivo-1280.webp';
import delfinoImg from '../assets/webp/delfino.webp';
import sanFruttuosoImg from '../assets/webp/2.webp';
import sanFruttuosoHeroImg from '../assets/webp/7.webp';
import sanFruttuosoBeachImg from '../assets/webp/5.webp';
import dolphinsVideo from '../assets/video/dolphins/001.mov';
import boatIcon from '../assets/icons/on-black/boat.svg';
import clockIcon from '../assets/icons/on-black/clock.svg';
import cameraIcon from '../assets/icons/on-black/camera.svg';
import fireExtinguisherIcon from '../assets/icons/on-black/fire-extinguisher.svg';
import healthIcon from '../assets/icons/on-black/health.svg';
import musicalNoteIcon from '../assets/icons/on-black/musical-note.svg';
import petIcon from '../assets/icons/on-black/pet.svg';
import substanceIcon from '../assets/icons/on-black/substance.svg';
import wheelchairIcon from '../assets/icons/on-black/wheelchair.svg';
import boccadasseImg from '../assets/webp/boccadasse.webp';
import boxImg from '../assets/webp/box.webp';
import borgoImg from '../assets/webp/borgo.webp';
import genoveseMeImg from '../assets/webp/genovese-me.webp';
import festeggiataImg from '../assets/webp/festeggiata.webp';
import deliverImg from '../assets/webp/deliver.webp';
import lindaImg from '../assets/webp/linda.webp';
import './GourmetSunsetCruisePage.css';

const STORY_PHOTOS = [
  sanFruttuosoImg,
  sanFruttuosoBeachImg,
  camogliImg,
  boccadasseImg
];

const FOOD_STORY_PHOTOS = [
  boxImg,
  borgoImg,
  genoveseMeImg,
  festeggiataImg,
  deliverImg,
  lindaImg
];

const CONTENT_ICONS = {
  accessibility: wheelchairIcon,
  photos: cameraIcon,
  pets: petIcon,
  music: musicalNoteIcon,
  safety: fireExtinguisherIcon,
  substances: substanceIcon,
  allergens: healthIcon,
};

export default function GourmetSunsetCruisePage({
  lang,
  setLang,
  experience,
  bookingUrl,
  onBookNowClick,
  pageUi,
}) {
  const [videoError, setVideoError] = useState(false);
  const [openFaqItemId, setOpenFaqItemId] = useState('weather');
  const locale = getLocale(lang);
  const content = locale.gourmetSunsetCruise || getLocale('en').gourmetSunsetCruise;

  return (
    <>
      <Navbar lang={lang} setLang={setLang} />
      <main className="gourmet-cruise-page">
        <section className="gourmet-cruise-hero" aria-labelledby="gourmet-cruise-title">
          <img
            className="gourmet-cruise-hero-image"
            src={sanFruttuosoHeroImg}
            alt=""
            loading="eager"
            fetchPriority="high"
          />
          <div className="gourmet-cruise-hero-gradient" />
          <div className="gourmet-cruise-hero-content">
            <h1 id="gourmet-cruise-title">{experience.title}</h1>
            <p className="gourmet-cruise-hero-location">{content.location}</p>
            <dl className="gourmet-cruise-facts">
              <div className="gourmet-cruise-fact">
                <dt>
                  <img src={clockIcon} alt="" aria-hidden="true" />
                  <span>{content.schedule}</span>
                </dt>
                <dd>17:00 - 21:00</dd>
              </div>
              <div className="gourmet-cruise-fact">
                <dt>
                  <img src={boatIcon} alt="" aria-hidden="true" />
                  <span>{content.harbor}</span>
                </dt>
                <dd>Porto Antico</dd>
              </div>
            </dl>
            <Link to={bookingUrl} onClick={onBookNowClick} className="experience-detail-button gourmet-cruise-hero-book">
              {pageUi.book}
            </Link>
          </div>
        </section>

        <section className="gourmet-cruise-story" aria-labelledby="gourmet-cruise-story-title">
          <h2 id="gourmet-cruise-story-title">{content.storyTitle}</h2>
          <p>{content.paragraphs[0]}</p>

          <div className="gourmet-cruise-gallery" role="region" aria-label={content.galleryLabel}>
            <div className="gourmet-cruise-gallery-track">
              {STORY_PHOTOS.map((photo, index) => (
                <div key={photo} className="gourmet-cruise-gallery-slide">
                  <Image
                    src={photo}
                    alt={content.galleryAlts[index]}
                    version="plain"
                    ratio="19:13"
                    radius="sm"
                    size="full"
                    shadow="none"
                    className="gourmet-cruise-gallery-image"
                  />
                </div>
              ))}
            </div>
          </div>

          <p>{content.paragraphs[1]}</p>

          <div className="gourmet-cruise-video">
            <video
              src={dolphinsVideo}
              poster={delfinoImg}
              controls
              playsInline
              preload="none"
              aria-label={content.videoLabel}
              onError={() => setVideoError(true)}
            />
          </div>
          {videoError && (
            <p className="gourmet-cruise-video-error" role="status">
              {content.videoError}
            </p>
          )}

          <p>{content.paragraphs[2]}</p>

          <div className="gourmet-cruise-gallery" role="region" aria-label={content.secondGalleryLabel}>
            <div className="gourmet-cruise-gallery-track">
              {FOOD_STORY_PHOTOS.map((photo, index) => (
                <div key={photo} className="gourmet-cruise-gallery-slide">
                  <Image
                    src={photo}
                    alt={content.secondGalleryAlts[index]}
                    version="plain"
                    ratio="19:13"
                    radius="sm"
                    size="full"
                    shadow="none"
                    className={`gourmet-cruise-gallery-image${photo === deliverImg ? ' gourmet-cruise-gallery-image--delivery' : ''}`}
                  />
                </div>
              ))}
            </div>
          </div>
          <aside className="gourmet-cruise-callout">
            <p>{content.extraBottlesQuote}</p>
          </aside>
          <p>{content.closingParagraph}</p>
          <div className="gourmet-cruise-cta">
            {/* <p className="gourmet-cruise-cta-price">{content.startingPrice}</p> */}
            <Link to={bookingUrl} onClick={onBookNowClick} className="gourmet-cruise-cta-primary">
              {pageUi.book}
            </Link>
          </div>
        </section>

        <section className="gourmet-cruise-perks">
          <div className="gourmet-cruise-info-inner">
            <div className="gourmet-cruise-perks-list">
              {content.perks.map((perk) => (
                <div key={perk.id} className="gourmet-cruise-perk">
                  <span className="gourmet-cruise-info-icon" aria-hidden="true">
                    <img src={CONTENT_ICONS[perk.id]} alt="" />
                  </span>
                  <h3>{perk.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="gourmet-cruise-faq"
          aria-labelledby="gourmet-cruise-faq-title"
        >
          <div className="gourmet-cruise-info-inner">
            <p className="gourmet-cruise-info-eyebrow">{content.faqEyebrow}</p>
            <h2 id="gourmet-cruise-faq-title">{content.faqTitle}</h2>
            <div className="gourmet-cruise-info-list">
              {content.faqs.map((item) => (
                <details
                  key={item.id}
                  className="gourmet-cruise-info-item"
                  open={openFaqItemId === item.id}
                >
                  <summary
                    onClick={(event) => {
                      event.preventDefault();
                      setOpenFaqItemId((currentId) => (
                        currentId === item.id ? null : item.id
                      ));
                    }}
                  >
                    {CONTENT_ICONS[item.id] && (
                      <span className="gourmet-cruise-info-icon" aria-hidden="true">
                        <img src={CONTENT_ICONS[item.id]} alt="" />
                      </span>
                    )}
                    <span>{item.title}</span>
                  </summary>
                  <div className="gourmet-cruise-info-answer">
                    <p>{item.description}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

      </main>
      <div className="gourmet-cruise-related">
        <h2 className="gourmet-cruise-related-title">{content.relatedTitle}</h2>
        <RelatedExperiences lang={lang} experienceId="1" />
      </div>
    </>
  );
}
