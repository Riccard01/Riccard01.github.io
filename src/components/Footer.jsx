import React from "react";
import "./Footer.css";
import logo from '../assets/logo.svg';
import lighthouse800 from '../assets/optimized/footer-lighthouse-800.webp';
import lighthouse1600 from '../assets/optimized/footer-lighthouse-1600.webp';
import { getFooterUi } from '../locales/footerUi';

const DEPARTURE_PORTS = [
  { name: 'Porto Antico, Genova', latitude: 44.4094, longitude: 8.9274, pdf: 'porto-antico-genova.pdf' },
  { name: 'Porticciolo di Nervi', latitude: 44.3829, longitude: 9.0321, pdf: 'nervi.pdf' },
  { name: 'Porticciolo di Recco', latitude: 44.3591, longitude: 9.1423, pdf: 'recco.pdf' },
  { name: 'Porto di Camogli', latitude: 44.3515, longitude: 9.1509, pdf: 'camogli.pdf' },
  { name: 'Porto di Portofino', latitude: 44.3035, longitude: 9.2119, pdf: 'portofino.pdf' },
  { name: 'Porto di Santa Margherita Ligure', latitude: 44.3295, longitude: 9.2153, pdf: 'santa-margherita-ligure.pdf' },
];

export default function Footer({ lang = 'en' }) {
  const ui = getFooterUi(lang);

  return (
    <footer className="site-footer">
      <div className="footer-scene" aria-hidden="true">
        <img
          src={lighthouse800}
          srcSet={`${lighthouse800} 800w, ${lighthouse1600} 1600w`}
          sizes="100vw"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="footer-content">
        <section className="footer-ports" aria-labelledby="footer-ports-title">
          <h2 id="footer-ports-title">{ui.areas}</h2>
          <ul>
            {DEPARTURE_PORTS.map(({ name, latitude, longitude, pdf }) => {
              const coordinates = `${latitude.toFixed(4)}° N · ${longitude.toFixed(4)}° E`;
              return (
                <li key={name}>
                  <a
                    href={`/ports/${pdf}`}
                    download={pdf}
                    aria-label={`${name}, ${coordinates} — PDF`}
                  >
                    <span className="footer-port-name">{name}</span>
                    <span className="footer-port-coordinates">{coordinates}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <a className="footer-logo-link" href={`/${lang}`} aria-label={`${ui.home} - Leggero Tours`}>
          <img className="footer-logo" src={logo} alt="" />
        </a>

        <div className="footer-legal">
          <small>{ui.copyright}</small>
          <p>{ui.legalInfo} · {ui.taxId}</p>
          <p>{ui.taxNote}</p>
        </div>
      </div>
    </footer>
  );
}