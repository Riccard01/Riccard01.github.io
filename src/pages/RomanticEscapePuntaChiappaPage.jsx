import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from '../components/Image/Image';
import RelatedExperiences from '../components/RelatedExperiences/RelatedExperiences';
import { getLocale } from '../utils/locale';
import camogliImg from '../assets/port-camogli.webp';
import puntaChiappaImg from '../assets/puntachiappa.webp';
import camogliVillageImg from '../assets/camogli.webp';
import boccadasseImg from '../assets/boccadasse.jpg';
import soriImg from '../assets/sori.webp';
import nerviImg from '../assets/nervi.webp';
import portofinoImg from '../assets/portofino_extra_fee.webp';
import marianaImg from '../assets/mariana.webp';
import santaMargheritaImg from '../assets/santa_margherita_ligure_extra_fee.webp';
import marianImg from '../assets/marian.webp';
import meImg from '../assets/me.webp';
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
import './RomanticEscapePuntaChiappaPage.css';

const STORY_PHOTOS = [
  camogliImg,
  puntaChiappaImg,
  camogliVillageImg,
  boccadasseImg,
  soriImg,
];

const SECOND_STORY_PHOTOS = [
  nerviImg,
  portofinoImg,
  marianaImg,
  santaMargheritaImg,
  marianImg,
  meImg,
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

export default function RomanticEscapePuntaChiappaPage({
  lang,
  setLang,
  openWhatsApp,
  bookingPath,
  pageUi,
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [openInfoItemId, setOpenInfoItemId] = useState('weather');
  const locale = getLocale(lang);
  const fallbackLocale = getLocale('en');
  const content = locale.editorialDetails?.romanticEscapePuntaChiappa
    || fallbackLocale.editorialDetails.romanticEscapePuntaChiappa;
  const infoContent = locale.gourmetSunsetCruise || fallbackLocale.gourmetSunsetCruise;

  const playVideo = () => {
    if (!videoRef.current) return;
    setVideoError(false);
    videoRef.current.play().catch(() => setVideoError(true));
  };

  return (
    <>
      <Navbar lang={lang} setLang={setLang} />
      <main className="romantic-punta-chiappa-page">
        <section className="romantic-punta-chiappa-hero" aria-labelledby="romantic-punta-chiappa-title">
          <img
            className="romantic-punta-chiappa-hero-image"
            src={puntaChiappaImg}
            alt=""
            loading="eager"
            fetchPriority="high"
          />
          <div className="romantic-punta-chiappa-hero-gradient" />
          <div className="romantic-punta-chiappa-hero-content">
            <h1 id="romantic-punta-chiappa-title">{content.title}</h1>
            <p className="romantic-punta-chiappa-hero-location">{content.location}</p>
            <dl className="romantic-punta-chiappa-facts">
              <div className="romantic-punta-chiappa-fact">
                <dt>
                  <img src={clockIcon} alt="" aria-hidden="true" />
                  <span>{content.schedule}</span>
                </dt>
                <dd>{content.scheduleValue}</dd>
              </div>
              <div className="romantic-punta-chiappa-fact">
                <dt>
                  <img src={boatIcon} alt="" aria-hidden="true" />
                  <span>{content.harbor}</span>
                </dt>
                <dd>{content.harborValue}</dd>
              </div>
            </dl>
            <Link to={bookingPath} className="experience-detail-button">{pageUi.book}</Link>
          </div>
        </section>

        <section className="romantic-punta-chiappa-story" aria-labelledby="romantic-punta-chiappa-story-title">
          <h2 id="romantic-punta-chiappa-story-title">{content.storyTitle}</h2>
          <p>{content.paragraphs[0]}</p>

          <div className="romantic-punta-chiappa-gallery" aria-label={content.galleryLabel}>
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
                className="romantic-punta-chiappa-gallery-image"
              />
            ))}
          </div>

          <p>{content.paragraphs[1]}</p>

          <div className="romantic-punta-chiappa-video">
            <video
              ref={videoRef}
              src={dolphinsVideo}
              poster={puntaChiappaImg}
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
                className="romantic-punta-chiappa-video-play"
                onClick={playVideo}
                aria-label={content.playVideo}
              >
                <img src={playIcon} alt="" aria-hidden="true" />
              </button>
            )}
          </div>
          {videoError && (
            <p className="romantic-punta-chiappa-video-error" role="status">
              {content.videoError}
            </p>
          )}

          <p>{content.paragraphs[2]}</p>

          <div className="romantic-punta-chiappa-gallery" aria-label={content.secondGalleryLabel}>
            {SECOND_STORY_PHOTOS.map((photo, index) => (
              <Image
                key={photo}
                src={photo}
                alt={content.secondGalleryAlts[index]}
                version="plain"
                ratio="19:13"
                radius="sm"
                size="full"
                shadow="none"
                className="romantic-punta-chiappa-gallery-image"
              />
            ))}
          </div>
        </section>

        <section
          className="romantic-punta-chiappa-info"
          aria-labelledby="romantic-punta-chiappa-info-title"
        >
          <div className="romantic-punta-chiappa-info-inner">
            <p className="romantic-punta-chiappa-info-eyebrow">{infoContent.infoEyebrow}</p>
            <h2 id="romantic-punta-chiappa-info-title">{infoContent.infoTitle}</h2>
            <div className="romantic-punta-chiappa-info-list">
              {infoContent.infoItems.map((item) => (
                <details
                  key={item.id}
                  className="romantic-punta-chiappa-info-item"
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
                    <span className="romantic-punta-chiappa-info-icon" aria-hidden="true">
                      <img src={INFO_ICONS[item.id]} alt="" />
                    </span>
                    <span>{item.title}</span>
                  </summary>
                  <div className="romantic-punta-chiappa-info-answer">
                    <p>{item.description}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="romantic-punta-chiappa-cta" aria-label={content.title}>
          <a href="tel:+393463365699" className="romantic-punta-chiappa-cta-primary">{content.callNow}</a>
          <button type="button" className="romantic-punta-chiappa-cta-secondary" onClick={openWhatsApp}>
            {pageUi.request}
          </button>
        </section>
      </main>
      <RelatedExperiences lang={lang} experienceId="4" />
      <Footer lang={lang} />
    </>
  );
}
