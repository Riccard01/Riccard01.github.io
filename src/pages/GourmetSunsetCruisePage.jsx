import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from '../components/Image/Image';
import { getLocale } from '../utils/locale';
import camogliImg from '../assets/camogli.webp';
import delfinoImg from '../assets/delfino.jpg';
import puntaChiappaImg from '../assets/puntachiappa.webp';
import sanFruttuosoImg from '../assets/new/sanfruttuoso-1-LN06.jpg';
import sanFruttuosoHeroImg from '../assets/new/webp/aperitivo-box-white-fixed.webp';
import sanFruttuosoBeachImg from '../assets/sanfru.webp';
import dolphinsVideo from '../assets/video/dolphins/001.mov';
import boatIcon from '../assets/icons/on-black/boat.svg';
import clockIcon from '../assets/icons/on-black/clock.svg';
import playIcon from '../assets/icons/on-black/play.svg';
import './GourmetSunsetCruisePage.css';

const STORY_PHOTOS = [
  sanFruttuosoImg,
  sanFruttuosoBeachImg,
  camogliImg,
  puntaChiappaImg,
];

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

          <p>
            {content.paragraphs[1].before}
            <strong>{content.restaurantName}</strong>
            {content.paragraphs[1].after}
          </p>

          <div className="gourmet-cruise-video">
            <video
              ref={videoRef}
              src={dolphinsVideo}
              poster={delfinoImg}
              controls
              playsInline
              preload="metadata"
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
          <p>{content.paragraphs[3]}</p>
        </section>

        <section className="gourmet-cruise-cta" aria-label={experience.title}>
          <Link to={bookingPath} className="gourmet-cruise-cta-primary">{pageUi.book}</Link>
          <button type="button" className="gourmet-cruise-cta-secondary" onClick={onWhatsApp}>
            {pageUi.request}
          </button>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
