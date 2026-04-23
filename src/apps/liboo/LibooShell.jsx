import { Outlet } from "react-router-dom";
import LibooFooter from "./components/Footer";
import Header from "./components/Header";
import "./liboo.css";

function LibooShell({ children }) {
  return (
    <div className="liboo-shell">
      <a className="skip-link liboo-skip-link" href="#main-content">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="main-content" className="liboo-main">
        {children || <Outlet />}
      </main>
      <LibooFooter />
    </div>
  );
}

export default LibooShell;
