import { Link } from "react-router-dom";
import { findAppBySlug } from "../../../config/apps";
import { libooFooterLinks } from "../libooContent";
import LibooIcon from "./LibooIcon";

const liboo = findAppBySlug("liboo");

function LibooFooter() {
  return (
    <footer className="liboo-footer">
      <div className="liboo-container liboo-footer__inner">
        <div className="liboo-footer__brand">
          <Link className="liboo-brand" to={liboo.routes.detail}>
            <LibooIcon name="open-book" className="liboo-brand__icon" />
            <span>liboo</span>
          </Link>
          <p>Sua biblioteca pessoal, mais bonita, organizada e viva dentro do gabuy.</p>
        </div>

        <div className="liboo-footer__links">
          <div>
            <h3>Navegacao</h3>
            <ul>
              <li>
                <Link to={`${liboo.routes.detail}#recursos`}>Recursos</Link>
              </li>
              <li>
                <Link to={`${liboo.routes.detail}#como-funciona`}>Como funciona</Link>
              </li>
              <li>
                <Link to={`${liboo.routes.detail}#sobre`}>Sobre</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Institucional</h3>
            <ul>
              {libooFooterLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default LibooFooter;
