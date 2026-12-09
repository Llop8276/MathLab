import {
  Calculator,
  Activity,
  Sigma,
  History,
  Settings,
  BookOpen,
} from "lucide-react";

const navigation = [
  { name: "Calculadora", icon: Calculator },
  { name: "Límites", icon: Activity },
  { name: "Derivadas", icon: Sigma },
  { name: "Integrales", icon: BookOpen },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Sigma size={25} />
        </div>

        <div>
          <h2>MathLab</h2>
          <span>Multivariable calculus</span>
        </div>
      </div>

      <div className="sidebar-section">
        <span className="section-label">WORKSPACE</span>

        <nav>
          {navigation.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${index === 0 ? "active" : ""}`}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <button className="nav-item">
          <History size={19} />
          <span>Historial</span>
        </button>

        <button className="nav-item">
          <Settings size={19} />
          <span>Configuración</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
