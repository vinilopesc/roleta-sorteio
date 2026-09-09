import vortexLogo from '../assets/vortex-logo.png';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__text">Desenvolvido pela Vortex Development</span>
      <img src={vortexLogo} alt="Vortex Development" className="footer__logo" />
    </footer>
  );
}
