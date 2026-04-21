import { Link } from "react-router-dom";
import { apps } from "../config/apps";
import { siteConfig } from "../config/site";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="footer-title">{siteConfig.name}</p>
          <p className="footer-copy">{siteConfig.description}</p>
        </div>

        <div>
          <p className="footer-title">Apps</p>
          <ul className="footer-list">
            {apps.map((app) => (
              <li key={app.id}>
                <Link to={app.routes.detail}>{app.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-title">Contato</p>
          <ul className="footer-list">
            <li>
              <a href={`mailto:${siteConfig.contactEmail}`}>
                {siteConfig.contactEmail}
              </a>
            </li>
            <li>
              <Link to="/apps">Catálogo de apps</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
