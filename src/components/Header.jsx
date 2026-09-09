import logo from '../assets/logo.png';
import './header.css';

export default function Header() {
  return (
    <header className="header">
      <img src={logo} alt="Logo ALI Produtividade e Sebrae" className="header__logo" />
    </header>
  );
}
