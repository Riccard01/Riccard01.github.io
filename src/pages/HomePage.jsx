import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './HomePage.css';
import ReviewCarousel from '../components/ReviewCarousel';
import Faq from '../components/Faq';
import { getLocale } from '../utils/locale';
import { getHomeUi } from '../locales/homeUi';
import backgroundImg from '../assets/optimized/home-bg-1247.webp';
import homeHeroVideo from '../assets/home-hero.mov';
import riccardoAvatar from '../assets/webp/linda.webp'; // sostituisci con il file esatto dell'avatar di Riccardo se diverso
import ExperienceCarousel from '../components/ExperienceCarousel/ExperienceCarousel';

const WHATSAPP_URL = 'https://wa.me/393463365699';

function openWhatsApp() {
  window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
}

function HomePage({ lang = 'en', setLang = () => {} }) {
  const dict = getLocale(lang);
  const homeUi = getHomeUi(lang);
  const titleLines = (dict.homepage.title || '').split('\n');

  useEffect(() => {
    document.body.classList.add('page-home');
    return () => {
      document.body.classList.remove('page-home');
    };
  }, []);

  return (
    <>
      <Navbar lang={lang} setLang={setLang} />
      <section className="hero-section" id="about">
        <video
          className="hero-video"
          src={homeHeroVideo}
          poster={backgroundImg}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="app-content">
          <h1 className="main-title">
            {titleLines.length > 1 ? (
              <>
                {titleLines[0]}
                <br /> {titleLines[1]}
              </>
            ) : (
              dict.homepage.title || ''
            )}
          </h1>
          <div className="hero-subtitle">
            <p>{dict.homepage.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="experiences" id="experiences">
        <div className="experiences__intro">
          <h2>{homeUi.experienceSectionTitle}</h2>
          <p>{homeUi.experienceSectionSubtitle}</p>
        </div>
        <ExperienceCarousel
          lang={lang}
          ariaLabel={homeUi.experienceSectionTitle}
        />
        <section className="experiences-contact" aria-labelledby="experiences-contact-title">
          <div className="experiences-contact__content">
            <h2 id="experiences-contact-title">{homeUi.contactTitle}</h2>
            <p>{homeUi.contactNote}</p>
            <button
              type="button"
              className="experiences-contact__button nav-whatsapp"
              onClick={openWhatsApp}
            >
              <img src={riccardoAvatar} alt="Riccardo" className="whatsapp-avatar" />
              <span>{homeUi.whatsappUs || homeUi.callNow}</span>
            </button>
          </div>
        </section>
      </section>

      <ReviewCarousel lang={lang} />

      <Faq lang={lang} />

      <Footer lang={lang} />
    </>
  );
}

export default HomePage;