import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from '../components/Image/Image';
import RelatedExperiences from '../components/RelatedExperiences/RelatedExperiences';
import { getLocale } from '../utils/locale';
import camogliImg from '../assets/optimized/experience-aperitivo-1280.webp';
import delfinoImg from '../assets/delfino.jpg';
import puntaChiappaImg from '../assets/puntachiappa.webp';
import sanFruttuosoImg from '../assets/new/2.jpg';
import sanFruttuosoHeroImg from '../assets/new/7.jpg';
import sanFruttuosoBeachImg from '../assets/new/5.jpg';
import dolphinsVideo from '../assets/video/dolphins/001.mov';
import boatIcon from '../assets/icons/on-black/boat.svg';
import clockIcon from '../assets/icons/on-black/clock.svg';
import cameraIcon from '../assets/icons/on-black/camera.svg';
import fireExtinguisherIcon from '../assets/icons/on-black/fire-extinguisher.svg';
import healthIcon from '../assets/icons/on-black/health.svg';
import musicalNoteIcon from '../assets/icons/on-black/musical-note.svg';
import petIcon from '../assets/icons/on-black/pet.svg';
import playIcon from '../assets/icons/on-black/play.svg';
import rainyCloudsIcon from '../assets/icons/on-black/rainy-clouds.svg';
import substanceIcon from '../assets/icons/on-black/substance.svg';
import wheelchairIcon from '../assets/icons/on-black/wheelchair.svg';
import boccadasseImg from '../assets/boccadasse.jpg';
import boxImg from '../assets/box.jpg';
import borgoImg from '../assets/borgo.webp';
import genoveseMeImg from '../assets/genovese-me.jpg';
import festeggiataImg from '../assets/festeggiata.jpg';
import deliverImg from '../assets/deliver.jpg';
import lindaImg from '../assets/Linda.webp';
import './GourmetSunsetCruisePage.css';

const STORY_PHOTOS = [
  sanFruttuosoImg,
  sanFruttuosoBeachImg,
  camogliImg,
  puntaChiappaImg,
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

const INFO_ICONS = {
  weather: rainyCloudsIcon,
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
  bookingPath,
  onWhatsApp,
  pageUi,
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [openInfoItemId, setOpenInfoItemId] = useState('weather');
  const locale = getLocale(lang);
  const content = locale.gourmetSunsetCruise || getLocale('en').gourmetSunsetCruise;

  const playVideo = () => {
    if (!videoRef.current) return;
    setVideoError(false);
    videoRef.current.play().catch(() => setVideoError(true));
  };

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
            <Link to={bookingPath} className="experience-detail-button">{pageUi.book}</Link>
          </div>
        </section>

        <section className="gourmet-cruise-story" aria-labelledby="gourmet-cruise-story-title">
          <h2 id="gourmet-cruise-story-title">{content.storyTitle}</h2>
          <p>{content.paragraphs[0]}</p>

          <div className="gourmet-cruise-gallery" aria-label={content.galleryLabel}>
            {STORY_PHOTOS.map((photo, index) => (
              <Image
                key={photo}
                src={photo}
                alt={content.galleryAlts[index]}
                version="plain"
                ratio="19:13"
                radius="sm"
                size="full"
                shadow="none"
                className="gourmet-cruise-gallery-image"
              />
            ))}
          </div>

          <p>{content.paragraphs[1]}</p>

          <div className="gourmet-cruise-video">
            <video
              ref={videoRef}
              src={dolphinsVideo}
              poster={delfinoImg}
              controls
              playsInline
              preload="none"
              aria-label={content.videoLabel}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onError={() => setVideoError(true)}
            />
            {!isPlaying && (
              <button
                type="button"
                className="gourmet-cruise-video-play"
                onClick={playVideo}
                aria-label={content.playVideo}
              >
                <img src={playIcon} alt="" aria-hidden="true" />
              </button>
            )}
          </div>
          {videoError && (
            <p className="gourmet-cruise-video-error" role="status">
              {content.videoError}
            </p>
          )}

          <p>{content.paragraphs[2]}</p>

          <div className="gourmet-cruise-gallery" aria-label={content.secondGalleryLabel}>
            {FOOD_STORY_PHOTOS.map((photo, index) => (
              <Image
                key={photo}
                src={photo}
                alt={content.secondGalleryAlts[index]}
                version="plain"
                ratio="19:13"
                radius="sm"
                size="full"
                shadow="none"
                className={`gourmet-cruise-gallery-image${photo === deliverImg ? ' gourmet-cruise-gallery-image--delivery' : ''}`}
              />
            ))}
          </div>
        </section>

        <section
          className="gourmet-cruise-info"
          aria-labelledby="gourmet-cruise-info-title"
        >
          <div className="gourmet-cruise-info-inner">
            <p className="gourmet-cruise-info-eyebrow">{content.infoEyebrow}</p>
            <h2 id="gourmet-cruise-info-title">{content.infoTitle}</h2>
            <div className="gourmet-cruise-info-list">
              {content.infoItems.map((item) => (
                <details
                  key={item.id}
                  className="gourmet-cruise-info-item"
                  open={openInfoItemId === item.id}
                >
                  <summary
                    onClick={(event) => {
                      event.preventDefault();
                      setOpenInfoItemId((currentId) => (
                        currentId === item.id ? null : item.id
                      ));
                    }}
                  >
                    <span className="gourmet-cruise-info-icon" aria-hidden="true">
                      <img src={INFO_ICONS[item.id]} alt="" />
                    </span>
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

        <section className="gourmet-cruise-cta" aria-label={experience.title}>
          <Link to={bookingPath} className="gourmet-cruise-cta-primary">{pageUi.book}</Link>
          <button type="button" className="gourmet-cruise-cta-secondary" onClick={onWhatsApp}>
            {pageUi.request}
          </button>
        </section>
      </main>
      <RelatedExperiences lang={lang} experienceId="1" />
      <Footer lang={lang} />
    </>
  );
}
