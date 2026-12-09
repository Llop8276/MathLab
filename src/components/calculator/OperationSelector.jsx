import { Activity, Sigma, BookOpen } from "lucide-react";

const operations = [
  {
    id: "limits",
    name: "Límites",
    description: "Evaluar límites multivariables",
    icon: Activity,
  },
  {
    id: "derivatives",
    name: "Derivadas",
    description: "Derivadas parciales y superiores",
    icon: Sigma,
  },
  {
    id: "integrals",
    name: "Integrales",
    description: "Integrales simples y múltiples",
    icon: BookOpen,
  },
];

function OperationSelector({ selected, onSelect }) {
  return (
    <div className="operation-grid">
      {operations.map((operation) => {
        const Icon = operation.icon;

        return (
          <button
            key={operation.id}
            className={`operation-card ${
              selected === operation.id ? "selected" : ""
            }`}
            onClick={() => onSelect(operation.id)}
          >
            <div className="operation-icon">
              <Icon size={23} />
            </div>

            <h3>{operation.name}</h3>
            <p>{operation.description}</p>
          </button>
        );
      })}
    </div>
  );
}

export default OperationSelector;
