import { Search } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="breadcrumb">
        Workspace <span>/</span> Calculadora
      </div>

      <div className="header-actions">
        <button className="search-button">
          <Search size={17} />
          <span>Buscar...</span>
          <kbd>Ctrl K</kbd>
        </button>

        <div className="avatar">R</div>
      </div>
    </header>
  );
}

export default Header;
