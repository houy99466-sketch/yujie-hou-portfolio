import { useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

import { getNavItems, getSiteMeta, publicLinks } from '../data/site.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { language, setLanguage, copy } = useLanguage()
  const siteMeta = getSiteMeta(language)
  const navItems = getNavItems(language)

  const closeMenu = () => setMenuOpen(false)
  const changeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage)
    closeMenu()
  }

  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">
        {copy.shell.skip}
      </a>
      <header className="site-header">
        <Link className="brand" to="/" aria-label={copy.shell.homeLabel} onClick={closeMenu}>
          <svg className="monogram" viewBox="0 0 42 36" aria-hidden="true">
            <path
              d="M3 5l8 13L21 5M11 18v13M24 14v17M24 20h13M37 5v26"
              fill="none"
              stroke="currentColor"
              strokeWidth="4.5"
            />
          </svg>
          <span className="brand-copy">
            <strong>{siteMeta.name}</strong>
          </span>
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? copy.shell.closeMenu : copy.shell.openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          className={`primary-nav ${menuOpen ? 'is-open' : ''}`}
          id="primary-navigation"
          aria-label={copy.shell.navigation}
        >
          {navItems.map((item) =>
            item.href.includes('#') ? (
              <Link
                key={item.href}
                to={item.href}
                className={item.href === location.pathname + location.hash ? 'is-active' : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ) : (
              <NavLink
                to={item.href}
                end={item.end}
                key={item.href}
                onClick={closeMenu}
                className={({ isActive }) => (isActive && !location.hash ? 'is-active' : undefined)}
              >
                {item.label}
              </NavLink>
            ),
          )}
          <div className="language-switch" role="group" aria-label={copy.shell.language}>
            <button
              type="button"
              aria-label="中文"
              aria-pressed={language === 'zh'}
              onClick={() => changeLanguage('zh')}
            >
              中文
            </button>
            <button
              type="button"
              aria-label="English"
              aria-pressed={language === 'en'}
              onClick={() => changeLanguage('en')}
            >
              EN
            </button>
          </div>
        </nav>

        <a
          className="header-download"
          href={publicLinks.cv}
          download
          aria-label={language === 'en' ? 'Download English CV' : '下载英文简历'}
        >
          <Download aria-hidden="true" size={17} />
          <span>CV</span>
        </a>
      </header>

      <main id="main-content" tabIndex="-1" key={location.pathname}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="shell footer-layout">
          <div>
            <strong>{siteMeta.name}</strong>
            <span>{copy.shell.footerDescription}</span>
          </div>
          <div className="footer-links">
            <Link to="/skills">{copy.routeTitles.skills}</Link>
            <Link to="/ai-workflows">{copy.routeTitles.workflows}</Link>
            <Link to="/contact">{copy.shell.email}</Link>
            <a href={publicLinks.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <Link to="/profile">{copy.shell.profile}</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
