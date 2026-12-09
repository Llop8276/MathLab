import { useEffect, useRef } from "react";
import Plotly from "plotly.js-dist-min";

function GraphPanel({ graph }) {
  const graphRef = useRef(null);

  useEffect(() => {
    if (!graph || !graphRef.current) return;

    const trace =
      graph.type === "2d"
        ? {
            x: graph.x,
            y: graph.y,
            type: "scatter",
            mode: "lines",
            name: "f(x)",
          }
        : {
            x: graph.x,
            y: graph.y,
            z: graph.z,
            type: "surface",
            colorscale: "Viridis",
            name: "f(x,y)",
          };

    const layout =
      graph.type === "2d"
        ? {
            title: `f(${graph.variable})`,
            xaxis: { title: graph.variable },
            yaxis: { title: "f(x)" },
            autosize: true,
            margin: { t: 50, l: 50, r: 20, b: 50 },
          }
        : {
            title: "Superficie 3D",
            scene: {
              xaxis: { title: graph.variables[0] },
              yaxis: { title: graph.variables[1] },
              zaxis: { title: "f(x,y)" },
            },
            autosize: true,
            margin: { t: 50, l: 0, r: 0, b: 0 },
          };

    Plotly.react(graphRef.current, [trace], layout, {
      responsive: true,
      displaylogo: false,
    });

    return () => {
      if (graphRef.current) {
        Plotly.purge(graphRef.current);
      }
    };
  }, [graph]);

  return (
    <div className="graph-panel">
      <h3>Representación gráfica</h3>

      {graph ? (
        <div ref={graphRef} className="graph-container" />
      ) : (
        <p>La gráfica aparecerá aquí.</p>
      )}
    </div>
  );
}

export default GraphPanel;
