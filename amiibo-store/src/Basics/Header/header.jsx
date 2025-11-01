import { Link } from 'react-router-dom';
import './header.module.css';

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/" className="logo-link">
          <img
            src="https://cdn.wikimg.net/en/splatoonwiki/images/f/f0/S_Icon_amiibo_full.svg"
            alt="Amiibo Store Logo"
            className="logo-img"
          />
          <h1>Amiibo Store</h1>
        </Link>
      </div>
      <nav className="menu">
        <Link to="/profile" className="menu-button">
          👤 Profile
        </Link>
        <Link to="/cart" className="menu-button">
          🛒 Cart
        </Link>
      </nav>
    </header>
  );
}

export default Header;

