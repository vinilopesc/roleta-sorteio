import logoAli from '../assets/logo-ali.png';
import logoSebrae from '../assets/logo-sebrae.png';
import './header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header__badge">
        <img src={logoAli} alt="ALI Produtividade" className="header__logo header__logo--ali" />
        <span className="header__divider" aria-hidden="true" />
        <img src={logoSebrae} alt="Sebrae" className="header__logo header__logo--sebrae" />
      </div>
    </header>
  );
}
