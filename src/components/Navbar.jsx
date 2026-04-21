import { NavLink, useLocation } from "react-router-dom";
import { findAppBySlug } from "../config/apps";
import { siteConfig } from "../config/site";

function Navbar() {
  const location = useLocation();
  const isLibooRoute = location.pathname.startsWith("/apps/liboo");
  const liboo = findAppBySlug("liboo");

  const brandName = isLibooRoute ? liboo.name.toLowerCase() : siteConfig.name;
  const brandMark = isLibooRoute ? "l" : "g";
  const brandLabel = isLibooRoute
    ? "Ir para a home do Liboo"
    : "Ir para a home do gabuy";
  const brandTagline = siteConfig.tagline;

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink className="brand" to={isLibooRoute ? liboo.routes.detail : "/"} aria-label={brandLabel}>
          <span className="brand__mark">{brandMark}</span>
          <span>
            <strong>{brandName}</strong>
            <small>{brandTagline}</small>
          </span>
        </NavLink>

        <nav aria-label="Navegação principal">
          <ul className="nav-list">
            {siteConfig.navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    isActive ? "nav-link nav-link--active" : "nav-link"
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
