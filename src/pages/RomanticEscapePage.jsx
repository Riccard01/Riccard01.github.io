import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from '../components/Image/Image';
import RelatedExperiences from '../components/RelatedExperiences/RelatedExperiences';
import { getLocale } from '../utils/locale';
import { getBookingUi } from '../locales/bookingUi';
import { getExperienceUi } from '../locales/experienceUi';
import puntachiappaCamogliImg from '../assets/port-camogli.webp';
import puntachiappaImg from '../assets/puntachiappa.webp';
import puntachiappaVillageImg from '../assets/camogli.webp';
import boccadasseImg from '../assets/webp/boccadasse.webp';
import soriImg from '../assets/sori.webp';
import nerviImg from '../assets/nervi.webp';
import portofinoImg from '../assets/portofino_extra_fee.webp';
import marianaImg from '../assets/mariana.webp';
import santaMargheritaImg from '../assets/santa_margherita_ligure_extra_fee.webp';
import marianImg from '../assets/marian.webp';
import meImg from '../assets/me.webp';
import sanFruttuosoImg from '../assets/webp/2.webp';
import sanFruttuosoHeroImg from '../assets/webp/sanfruttuoso-tower.webp';
import sanFruttuosoBeachImg from '../assets/webp/5.webp';
import sanFruttuosoImgWebp from '../assets/sanfru.webp';
import sanFruttuosoImgAlt from '../assets/sanfrut.webp';
import sanFruttuosoBoatImg from '../assets/webp/sanfru-boat.webp';
import sanFruttuosoDetailImg from '../assets/webp/sanfruttuoso-1-LN06.webp';
import camogliImg from '../assets/webp/camogli.webp';
import sanFruttuosoThirdImg from '../assets/webp/3.webp';
import sanFruttuosoFourthImg from '../assets/webp/4.webp';
import sanFruttuosoSixthImg from '../assets/webp/6.webp';
import dolphinsVideo from '../assets/video/dolphins/001.mov';
import boatIcon from '../assets/icons/on-black/boat.svg';
import clockIcon from '../assets/icons/on-black/clock.svg';
import cameraIcon from '../assets/icons/on-black/camera.svg';
import fireExtinguisherIcon from '../assets/icons/on-black/fire-extinguisher.svg';
import healthIcon from '../assets/icons/on-black/health.svg';
import musicalNoteIcon from '../assets/icons/on-black/musical-note.svg';
import petIcon from '../assets/icons/on-black/pet.svg';
import rainyCloudsIcon from '../assets/icons/on-black/rainy-clouds.svg';
import substanceIcon from '../assets/icons/on-black/substance.svg';
import wheelchairIcon from '../assets/icons/on-black/wheelchair.svg';
import './GourmetSunsetCruisePage.css';

const STORY_PHOTOS = [
  sanFruttuosoImg,
  sanFruttuosoBeachImg,
  sanFruttuosoHeroImg,
  sanFruttuosoImgWebp,
  sanFruttuosoImgAlt,
];

const PUNTA_CHIAPPA_STORY_PHOTOS = [
  puntachiappaCamogliImg,
  puntachiappaImg,
  puntachiappaVillageImg,
  boccadasseImg,
  soriImg,
];

const SECOND_STORY_PHOTOS = [
  sanFruttuosoDetailImg,
  sanFruttuosoBoatImg,
  sanFruttuosoThirdImg,
  sanFruttuosoFourthImg,
  sanFruttuosoSixthImg,
  camogliImg,
];

const PUNTA_CHIAPPA_SECOND_STORY_PHOTOS = [
  nerviImg,
  portofinoImg,
  marianaImg,
  santaMargheritaImg,
  marianImg,
  meImg,
];

const CONTENT_ICONS = {
  weather: rainyCloudsIcon,
  accessibility: wheelchairIcon,
  photos: cameraIcon,
  pets: petIcon,
  music: musicalNoteIcon,
  safety: fireExtinguisherIcon,
  substances: substanceIcon,
  allergens: healthIcon,
};

const INCLUDED_PERK_IDS = new Set([
  'accessibility',
  'photos',
  'pets',
  'music',
  'safety',
  'allergens',
]);

export default function RomanticEscapePage({
  lang,
  setLang,
  experience,
  openWhatsApp,
  bookingUrl,
  onBookNowClick,
  pageUi,
}) {
  const [videoError, setVideoError] = useState(false);
  const [openInfoItemId, setOpenInfoItemId] = useState('weather');
  const locale = getLocale(lang);
  const fallbackLocale = getLocale('en');
  const contentKey = experience?.id === '4'
    ? 'romanticEscapePuntaChiappa'
    : 'romanticEscapeSanFruttuoso';
  const content = locale.editorialDetails?.[contentKey]
    || fallbackLocale.editorialDetails[contentKey];
  const infoContent = locale.romanticEscapeInfo || fallbackLocale.romanticEscapeInfo;
  const ui = pageUi || getExperienceUi(lang);
  const workInProgress = ui.workInProgress || getExperienceUi('en').workInProgress;
  const relatedExperienceId = String(experience?.id || '5');
  const storyPhotos = experience?.id === '4' ? PUNTA_CHIAPPA_STORY_PHOTOS : STORY_PHOTOS;
  const secondStoryPhotos = experience?.id === '4'
    ? PUNTA_CHIAPPA_SECOND_STORY_PHOTOS
    : SECOND_STORY_PHOTOS;
  const relatedTitle = locale.gourmetSunsetCruise?.relatedTitle
    || fallbackLocale.gourmetSunsetCruise.relatedTitle;

  if (experience?.id === '4') {
    return (
      <>
        <Navbar lang={lang} setLang={setLang} />
        <main className="gourmet-cruise-page gourmet-cruise-page--romantic-compact">
          <section className="gourmet-cruise-hero" aria-labelledby="romantic-escape-title">
            <img
              className="gourmet-cruise-hero-image"
              src={sanFruttuosoHeroImg}
              alt=""
              loading="eager"
              fetchPriority="high"
            />
            <div className="gourmet-cruise-hero-gradient" />
            <div className="gourmet-cruise-hero-content">
              <h1 id="romantic-escape-title">{experience.title}</h1>
              <p className="gourmet-cruise-hero-location">{content.location}</p>
              <dl className="gourmet-cruise-facts">
                <div className="gourmet-cruise-fact">
                  <dt>
                    <img src={clockIcon} alt="" aria-hidden="true" />
                    <span>{getBookingUi(lang).time}</span>
                  </dt>
                  <dd>{content.scheduleValue}</dd>
                </div>
              </dl>
            </div>
          </section>
          <section className="gourmet-cruise-story" aria-label={workInProgress}>
            <p>{workInProgress}</p>
          </section>
        </main>
        <div className="gourmet-cruise-related">
          <RelatedExperiences lang={lang} experienceId={relatedExperienceId} />
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar lang={lang} setLang={setLang} />
      <main className="gourmet-cruise-page">
        <section className="gourmet-cruise-hero" aria-labelledby="romantic-escape-title">
          <img
            className="gourmet-cruise-hero-image"
            src={sanFruttuosoHeroImg}
            alt=""
            loading="eager"
            fetchPriority="high"
          />
          <div className="gourmet-cruise-hero-gradient" />
          <div className="gourmet-cruise-hero-content">
            <h1 id="romantic-escape-title">{content.title}</h1>
            <p className="gourmet-cruise-hero-location">{content.location}</p>
            <dl className="gourmet-cruise-facts">
              <div className="gourmet-cruise-fact">
                <dt>
                  <img src={clockIcon} alt="" aria-hidden="true" />
                  <span>{content.schedule}</span>
                </dt>
                <dd>{content.scheduleValue}</dd>
              </div>
              <div className="gourmet-cruise-fact">
                <dt>
                  <img src={boatIcon} alt="" aria-hidden="true" />
                  <span>{content.harbor}</span>
                </dt>
                <dd>{content.harborValue}</dd>
              </div>
            </dl>
            <Link to={bookingUrl} onClick={onBookNowClick} className="experience-detail-button gourmet-cruise-hero-book">
              {ui.book}
            </Link>
          </div>
        </section>

        <section className="gourmet-cruise-story" aria-labelledby="romantic-escape-story-title">
          <h2 id="romantic-escape-story-title">{content.storyTitle}</h2>
          <p>{workInProgress}</p>

          <div className="gourmet-cruise-gallery" role="region" aria-label={content.galleryLabel}>
            <div className="gourmet-cruise-gallery-track">
              {storyPhotos.map((photo, index) => (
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

          <div className="gourmet-cruise-video">
            <video
              src={dolphinsVideo}
              poster={sanFruttuosoHeroImg}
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

          <div className="gourmet-cruise-gallery" role="region" aria-label={content.secondGalleryLabel}>
            <div className="gourmet-cruise-gallery-track">
              {secondStoryPhotos.map((photo, index) => (
                <div key={photo} className="gourmet-cruise-gallery-slide">
                  <Image
                    src={photo}
                    alt={content.secondGalleryAlts[index]}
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

          <div className="gourmet-cruise-cta">
            <p className="gourmet-cruise-cta-price">{experience?.price}</p>
            <Link to={bookingUrl} onClick={onBookNowClick} className="gourmet-cruise-cta-primary">
              {ui.book}
            </Link>
            <button type="button" className="gourmet-cruise-cta-secondary" onClick={openWhatsApp}>
              {ui.request}
            </button>
          </div>
        </section>

        <section className="gourmet-cruise-perks">
          <div className="gourmet-cruise-info-inner">
            <div className="gourmet-cruise-perks-list">
              {infoContent.items
                .filter((item) => INCLUDED_PERK_IDS.has(item.id))
                .map((item) => (
                  <div key={item.id} className="gourmet-cruise-perk">
                    <span className="gourmet-cruise-info-icon" aria-hidden="true">
                      <img src={CONTENT_ICONS[item.id]} alt="" />
                    </span>
                    <h3>{item.title}</h3>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <section className="gourmet-cruise-faq" aria-labelledby="romantic-escape-info-title">
          <div className="gourmet-cruise-info-inner">
            <p className="gourmet-cruise-info-eyebrow">{infoContent.eyebrow}</p>
            <h2 id="romantic-escape-info-title">{infoContent.title}</h2>
            <div className="gourmet-cruise-info-list">
              {infoContent.items.map((item) => (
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
                      <img src={CONTENT_ICONS[item.id]} alt="" />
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
      </main>
      <div className="gourmet-cruise-related">
        <h2 className="gourmet-cruise-related-title">{relatedTitle}</h2>
        <RelatedExperiences lang={lang} experienceId={relatedExperienceId} />
      </div>
      <Footer lang={lang} />
    </>
  );
}
