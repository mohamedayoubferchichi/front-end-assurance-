import { Link, Route, Routes } from 'react-router-dom'
import logo from './assets/assurgo-logo_Version2.svg'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import MaVoiturePage from './pages/MaVoiturePage'
import RegisterPage from './pages/RegisterPage'

const quickLinks = ['Assistance', 'Agences', 'Contact', 'Bulletin']

const navItems = [
  { label: 'Ma voiture', to: '/ma-voiture' },
  { label: 'Mon habitation' },
  { label: 'Mon voyage' },
  { label: 'Ma prévoyance' }
]

export default function App() {
  return (
    <div className="page">
      <div className="right-floating">
        {quickLinks.map((item) => (
          <button key={item}>{item}</button>
        ))}
      </div>

      <header className="topbar">
        <div className="container nav-wrap">
          <Link className="brand" to="/">
            <img src={logo} alt="AssurGo" className="brand-logo" />
            <span>AssurGo Assurances</span>
          </Link>
          <nav className="nav-links">
            {navItems.map((item) => (
              item.to ? (
                <Link to={item.to} key={item.label}>
                  {item.label}
                </Link>
              ) : (
                <a href="#" key={item.label}>
                  {item.label}
                </a>
              )
            ))}
          </nav>
          <div className="nav-actions">
            <button className="cta-btn">Découvrez AssurGo</button>
            <Link to="/se-connecter" className="nav-btn secondary-btn">
              Se connecter
            </Link>
            <Link to="/creer-compte" className="nav-btn primary-btn">
              Créer un compte
            </Link>
          </div>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ma-voiture" element={<MaVoiturePage />} />
        <Route path="/se-connecter" element={<LoginPage />} />
        <Route path="/creer-compte" element={<RegisterPage />} />
      </Routes>

      <section id="contact" className="footer-main">
        <div className="container footer-main-grid">
          <div>
            <img src={logo} alt="AssurGo" className="footer-logo" />
            <p>9 rue de Palestine cité des affaires</p>
            <p>Kheireddine 2060 La Goulette</p>
            <p>70 255 000</p>
          </div>
          <div>
            <h5>Découvrir</h5>
            <a href="#">FAQs</a>
            <a href="#">Téléchargements</a>
          </div>
          <div>
            <h5>Contact</h5>
            <a href="#">Lexique</a>
            <a href="#">Accès partenaires</a>
          </div>
          <div>
            <h5>Actualités</h5>
            <a href="#">Plan du site</a>
            <a href="#">IAA</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-wrap">
          <p>© 2026 AssurGo Assurances</p>
          <p>Tous droits réservés</p>
        </div>
      </footer>
    </div>
  )
}
