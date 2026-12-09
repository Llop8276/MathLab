import { Sigma, AlertCircle, CheckCircle2 } from "lucide-react";
import katex from "katex";
import "katex/dist/katex.min.css";

function MathExpression({ expression }) {
  const formula = katex.renderToString(expression || "", {
    throwOnError: false,
    displayMode: true,
    output: "html",
  });

  return (
    <div
      className="result-value"
      dangerouslySetInnerHTML={{ __html: formula }}
    />
  );
}

function ResultPanel({ result, loading, error }) {
  return (
    <div className="result-panel">
      <div className="result-header">
        <Sigma size={20} />
        <h3>Resultado</h3>
      </div>

      <div className="result-content">
        {loading ? (
          <p>Calculando...</p>
        ) : error ? (
          <div className="error-message">
            <AlertCircle size={18} />
            <p>{error}</p>
          </div>
        ) : result ? (
          <div className="result-success">
            <CheckCircle2 size={18} />

            <div>
              <span>Resultado obtenido</span>
              <MathExpression expression={result.latex} />
            </div>
          </div>
        ) : (
          <p>El resultado aparecerá aquí.</p>
        )}
      </div>

      {result?.steps?.length > 0 && (
        <div className="procedure-section">
          <h3>Procedimiento paso a paso</h3>

          {result.steps.map((step, index) => (
            <div className="procedure-step" key={index}>
              <div className="step-number">{index + 1}</div>

              <div className="step-content">
                <h4>{step.title}</h4>
                <p>{step.description}</p>

                <MathExpression expression={step.latex} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ResultPanel;
