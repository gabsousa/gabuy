import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { findAppBySlug } from "../../../config/apps";
import { libooDownloadHref } from "../libooContent";
import LibooIcon from "./LibooIcon";

const liboo = findAppBySlug("liboo");

function linkFor(hash) {
  return `${liboo.routes.detail}${hash}`;
}

function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const resourceHref = linkFor("#recursos");
  const howItWorksHref = linkFor("#como-funciona");
  const aboutHref = linkFor("#sobre");

  return (
    <header className="liboo-header">
      <div className="liboo-container liboo-header__inner">
        <Link className="liboo-brand" to={liboo.routes.detail} aria-label="Ir para a home do Liboo">
          <LibooIcon name="open-book" className="liboo-brand__icon" />
          <span>liboo</span>
        </Link>

        <button
          type="button"
          className="liboo-header__toggle"
          aria-expanded={menuOpen}
          aria-label="Abrir menu do Liboo"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={menuOpen ? "liboo-header__nav liboo-header__nav--open" : "liboo-header__nav"}>
          <nav aria-label="Navegação do Liboo">
            <ul className="liboo-nav">
              <li>
                <Link to={resourceHref} onClick={() => setMenuOpen(false)}>
                  Recursos
                </Link>
              </li>
              <li>
                <Link to={howItWorksHref} onClick={() => setMenuOpen(false)}>
                  Como funciona
                </Link>
              </li>
              <li>
                <Link to={aboutHref} onClick={() => setMenuOpen(false)}>
                  Sobre
                </Link>
              </li>
              <li>
                <Link to={liboo.routes.privacy} onClick={() => setMenuOpen(false)}>
                  Privacidade
                </Link>
              </li>
            </ul>
          </nav>

          <Link className="liboo-button liboo-button--primary" to={libooDownloadHref}>
            <LibooIcon name="download" />
            <span>Baixar app</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
