import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from '../components/Image/Image';
import RelatedExperiences from '../components/RelatedExperiences/RelatedExperiences';
import { getLocale } from '../utils/locale';
import sanFruttuosoImg from '../assets/new/2.jpg';
import sanFruttuosoHeroImg from '../assets/new/sanfruttuoso-tower.jpg';
import sanFruttuosoBeachImg from '../assets/new/5.jpg';
import sanFruttuosoImgWebp from '../assets/sanfru.webp';
import sanFruttuosoImgAlt from '../assets/sanfrut.webp';
import sanFruttuosoBoatImg from '../assets/new/sanfru-boat.jpg';
import sanFruttuosoDetailImg from '../assets/new/sanfruttuoso-1-LN06.jpg';
import camogliImg from '../assets/new/camogli.jpg';
import sanFruttuosoThirdImg from '../assets/new/3.jpg';
import sanFruttuosoFourthImg from '../assets/new/4.jpg';
import sanFruttuosoSixthImg from '../assets/new/6.jpg';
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
import './RomanticEscapeSanFruttuosoPage.css';

const STORY_PHOTOS = [
  sanFruttuosoImg,
  sanFruttuosoBeachImg,
  sanFruttuosoHeroImg,
  sanFruttuosoImgWebp,
  sanFruttuosoImgAlt,
];

const SECOND_STORY_PHOTOS = [
  sanFruttuosoDetailImg,
  sanFruttuosoBoatImg,
  sanFruttuosoThirdImg,
  sanFruttuosoFourthImg,
  sanFruttuosoSixthImg,
  camogliImg,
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

export default function RomanticEscapeSanFruttuosoPage({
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
  const content = locale.editorialDetails?.romanticEscapeSanFruttuoso
    || fallbackLocale.editorialDetails.romanticEscapeSanFruttuoso;
  const infoContent = locale.gourmetSunsetCruise || fallbackLocale.gourmetSunsetCruise;

  const playVideo = () => {
    if (!videoRef.current) return;
    setVideoError(false);
    videoRef.current.play().catch(() => setVideoError(true));
  };

  return (
    <>
      <Navbar lang={lang} setLang={setLang} />
      <main className="romantic-san-fruttuoso-page">
        <section className="romantic-san-fruttuoso-hero" aria-labelledby="romantic-san-fruttuoso-title">
          <img
            className="romantic-san-fruttuoso-hero-image"
            src={sanFruttuosoHeroImg}
            alt=""
            loading="eager"
            fetchPriority="high"
          />
          <div className="romantic-san-fruttuoso-hero-gradient" />
          <div className="romantic-san-fruttuoso-hero-content">
            <h1 id="romantic-san-fruttuoso-title">{content.title}</h1>
            <p className="romantic-san-fruttuoso-hero-location">{content.location}</p>
            <dl className="romantic-san-fruttuoso-facts">
              <div className="romantic-san-fruttuoso-fact">
                <dt>
                  <img src={clockIcon} alt="" aria-hidden="true" />
                  <span>{content.schedule}</span>
                </dt>
                <dd>{content.scheduleValue}</dd>
              </div>
              <div className="romantic-san-fruttuoso-fact">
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

        <section className="romantic-san-fruttuoso-story" aria-labelledby="romantic-san-fruttuoso-story-title">
          <h2 id="romantic-san-fruttuoso-story-title">{content.storyTitle}</h2>
          <p>{content.paragraphs[0]}</p>

          <div className="romantic-san-fruttuoso-gallery" aria-label={content.galleryLabel}>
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
                className="romantic-san-fruttuoso-gallery-image"
              />
            ))}
          </div>

          <p>{content.paragraphs[1]}</p>

          <div className="romantic-san-fruttuoso-video">
            <video
              ref={videoRef}
              src={dolphinsVideo}
              poster={sanFruttuosoHeroImg}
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
                className="romantic-san-fruttuoso-video-play"
                onClick={playVideo}
                aria-label={content.playVideo}
              >
                <img src={playIcon} alt="" aria-hidden="true" />
              </button>
            )}
          </div>
          {videoError && (
            <p className="romantic-san-fruttuoso-video-error" role="status">
              {content.videoError}
            </p>
          )}

          <p>{content.paragraphs[2]}</p>

          <div className="romantic-san-fruttuoso-gallery" aria-label={content.secondGalleryLabel}>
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
                className="romantic-san-fruttuoso-gallery-image"
              />
            ))}
          </div>
        </section>

        <section
          className="romantic-san-fruttuoso-info"
          aria-labelledby="romantic-san-fruttuoso-info-title"
        >
          <div className="romantic-san-fruttuoso-info-inner">
            <p className="romantic-san-fruttuoso-info-eyebrow">{infoContent.infoEyebrow}</p>
            <h2 id="romantic-san-fruttuoso-info-title">{infoContent.infoTitle}</h2>
            <div className="romantic-san-fruttuoso-info-list">
              {infoContent.infoItems.map((item) => (
                <details
                  key={item.id}
                  className="romantic-san-fruttuoso-info-item"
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
                    <span className="romantic-san-fruttuoso-info-icon" aria-hidden="true">
                      <img src={INFO_ICONS[item.id]} alt="" />
                    </span>
                    <span>{item.title}</span>
                  </summary>
                  <div className="romantic-san-fruttuoso-info-answer">
                    <p>{item.description}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="romantic-san-fruttuoso-cta" aria-label={content.title}>
          <a href="tel:+393463365699" className="romantic-san-fruttuoso-cta-primary">{content.callNow}</a>
          <button type="button" className="romantic-san-fruttuoso-cta-secondary" onClick={openWhatsApp}>
            {pageUi.request}
          </button>
        </section>
      </main>
      <RelatedExperiences lang={lang} experienceId="5" />
      <Footer lang={lang} />
    </>
  );
}
