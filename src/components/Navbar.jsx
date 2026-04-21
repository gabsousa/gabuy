import { NavLink } from "react-router-dom";
import { siteConfig } from "../config/site";

function Navbar() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink className="brand" to="/" aria-label="Ir para a home do gabuy">
          <span className="brand__mark">g</span>
          <span>
            <strong>{siteConfig.name}</strong>
            <small>{siteConfig.tagline}</small>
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
