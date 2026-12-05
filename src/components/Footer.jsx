import vortexLogo from '../assets/vortex-logo.png';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__text">Powered by</span>
      <a
        className="footer__link"
        href="https://www.instagram.com/vortexdev.tech/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Vortex no Instagram (abre em nova aba)"
      >
        <img src={vortexLogo} alt="Vortex" className="footer__logo" />
      </a>
    </footer>
  );
}
