const API_URL = "https://mathlab-api-pwg4.onrender.com";

export async function calculateDerivative(expression, variable, order = 1) {
  const response = await fetch(`${API_URL}/derivatives`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      expression,
      variable,
      order,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al calcular la derivada");
  }

  return data;
}
export async function calculateLimit(expression, variables, point) {
  const response = await fetch(`${API_URL}/limits`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      expression,
      variables,
      point,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al calcular el límite");
  }

  return data;
}

export async function calculateIntegral(expression, variables, limits = null) {
  const response = await fetch(`${API_URL}/integrals`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      expression,
      variables,
      limits,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al calcular la integral");
  }

  return data;
}
export async function calculateGraph(expression, variables) {
  const response = await fetch(`${API_URL}/graphs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      expression,
      variables,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al generar la gráfica");
  }

  return data;
}
