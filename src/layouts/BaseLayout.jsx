import { Outlet, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function BaseLayout() {
  const location = useLocation();
  const isLibooRoute = location.pathname.startsWith("/apps/liboo");

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo
      </a>
      {!isLibooRoute ? <Navbar /> : null}
      <main id="main-content" className="site-main">
        <Outlet />
      </main>
      {!isLibooRoute ? <Footer /> : null}
    </div>
  );
}

export default BaseLayout;
