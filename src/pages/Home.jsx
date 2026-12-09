import { useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import GraphPanel from "../components/calculator/GraphPanel";

import OperationSelector from "../components/calculator/OperationSelector";
import FunctionInput from "../components/calculator/FunctionInput";
import ResultPanel from "../components/calculator/ResultPanel";

import { Calculator, Play } from "lucide-react";

import {
  calculateDerivative,
  calculateLimit,
  calculateIntegral,
  calculateGraph,
} from "../services/mathApi";

function Home() {
  const [operation, setOperation] = useState("derivatives");

  const [expression, setExpression] = useState("");

  const [variable, setVariable] = useState("x");
  const [order, setOrder] = useState(1);

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [graph, setGraph] = useState(null);

  // Límites
  const [limitVariables, setLimitVariables] = useState(["x", "y"]);
  const [limitPoint, setLimitPoint] = useState(["0", "0"]);

  // Integrales
  const [integrationVariables, setIntegrationVariables] = useState(["x"]);
  const [integralType, setIntegralType] = useState("indefinite");
  const [integralLimits, setIntegralLimits] = useState([["0", "1"]]);

  function updateIntegrationVariables(count) {
    const variables = ["x", "y", "z"].slice(0, count);

    setIntegrationVariables(variables);

    setIntegralLimits((previous) =>
      variables.map((_, index) => previous[index] || ["0", "1"]),
    );
  }

  function updateIntegralLimit(index, boundIndex, value) {
    setIntegralLimits((previous) => {
      const updated = previous.map((bounds) => [...bounds]);
      updated[index][boundIndex] = value;
      return updated;
    });
  }

  async function handleCalculate() {
    if (!expression.trim()) {
      setError("Introduce una función matemática.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      let data;

      if (operation === "derivatives") {
        data = await calculateDerivative(expression, variable, Number(order));
      } else if (operation === "limits") {
        data = await calculateLimit(
          expression,
          limitVariables,
          limitPoint.map(Number),
        );
      } else if (operation === "integrals") {
        const limits =
          integralType === "definite"
            ? integralLimits.map((bounds) =>
                bounds.map((value) => value.trim()),
              )
            : null;

        data = await calculateIntegral(
          expression,
          integrationVariables,
          limits,
        );
      }

      setResult({
        latex: data.latex || data.result || data.resultado || "",
        steps: data.steps || [],
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }

    let graphVariables = ["x"];

    if (operation === "limits" || operation === "integrals") {
      graphVariables =
        operation === "limits" ? limitVariables : integrationVariables;
    } else {
      graphVariables = ["x", "y"].includes(variable) ? [variable] : [variable];
    }

    const graphData = await calculateGraph(expression, graphVariables);

    setGraph(graphData);
  }

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Header />

        <section className="workspace">
          <div className="welcome-section">
            <span className="eyebrow">MATHEMATICAL WORKSPACE</span>

            <h1>Calculus, simplified.</h1>

            <p>
              Resuelve problemas de cálculo multivariable de forma rápida y
              precisa.
            </p>
          </div>

          <OperationSelector
            selected={operation}
            onSelect={(value) => {
              setOperation(value);
              setResult(null);
              setError("");
            }}
          />

          <section className="calculator-section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CALCULATOR</span>
                <h2>Nueva operación</h2>
              </div>

              <Calculator size={23} />
            </div>

            <div className="calculator-form">
              <div className="calculator-controls">
                <FunctionInput value={expression} onChange={setExpression} />

                {/* LÍMITES */}
                {operation === "limits" && (
                  <div className="calculation-options">
                    {limitVariables.map((variable, index) => (
                      <div className="option-field" key={variable}>
                        <label>{variable} tiende a:</label>

                        <input
                          type="number"
                          value={limitPoint[index]}
                          onChange={(e) => {
                            const updated = [...limitPoint];
                            updated[index] = e.target.value;
                            setLimitPoint(updated);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* DERIVADAS */}
                {operation === "derivatives" && (
                  <div className="calculation-options">
                    <div className="option-field">
                      <label htmlFor="variable">Variable</label>

                      <select
                        id="variable"
                        value={variable}
                        onChange={(e) => setVariable(e.target.value)}
                      >
                        <option value="x">x</option>
                        <option value="y">y</option>
                        <option value="z">z</option>
                      </select>
                    </div>

                    <div className="option-field">
                      <label htmlFor="order">Orden de derivación</label>

                      <select
                        id="order"
                        value={order}
                        onChange={(e) => setOrder(e.target.value)}
                      >
                        <option value="1">Primera</option>
                        <option value="2">Segunda</option>
                        <option value="3">Tercera</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* INTEGRALES */}
                {operation === "integrals" && (
                  <div className="integral-options">
                    <div className="calculation-options">
                      <div className="option-field">
                        <label htmlFor="integralType">Tipo de integral</label>

                        <select
                          id="integralType"
                          value={integralType}
                          onChange={(e) => setIntegralType(e.target.value)}
                        >
                          <option value="indefinite">Indefinida</option>
                          <option value="definite">Definida</option>
                        </select>
                      </div>

                      <div className="option-field">
                        <label htmlFor="integrationCount">
                          Número de variables
                        </label>

                        <select
                          id="integrationCount"
                          value={integrationVariables.length}
                          onChange={(e) =>
                            updateIntegrationVariables(Number(e.target.value))
                          }
                        >
                          <option value="1">Una variable</option>
                          <option value="2">Dos variables</option>
                          <option value="3">Tres variables</option>
                        </select>
                      </div>
                    </div>

                    <div className="integration-variables">
                      <span className="options-title">
                        Variables de integración
                      </span>

                      <div className="variable-tags">
                        {integrationVariables.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>

                    {integralType === "definite" && (
                      <div className="integral-bounds">
                        <span className="options-title">
                          Límites de integración
                        </span>

                        {integrationVariables.map((item, index) => (
                          <div className="calculation-options" key={item}>
                            <div className="option-field">
                              <label>Límite inferior de {item}</label>

                              <input
                                type="text"
                                value={integralLimits[index][0]}
                                onChange={(e) =>
                                  updateIntegralLimit(index, 0, e.target.value)
                                }
                              />
                            </div>

                            <div className="option-field">
                              <label>Límite superior de {item}</label>

                              <input
                                type="text"
                                value={integralLimits[index][1]}
                                onChange={(e) =>
                                  updateIntegralLimit(index, 1, e.target.value)
                                }
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <button
                  className="calculate-button"
                  onClick={handleCalculate}
                  disabled={loading}
                >
                  <Play size={17} />
                  {loading ? "Calculando..." : "Calcular"}
                </button>
              </div>

              <ResultPanel result={result} loading={loading} error={error} />
              <GraphPanel graph={graph} />
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default Home;
