import sympy as sp
import numpy as np


def generate_graph(expression, variables):
    symbols = {
        "x": sp.Symbol("x"),
        "y": sp.Symbol("y"),
        "z": sp.Symbol("z")
    }

    function = sp.sympify(expression)

    if not variables or len(variables) > 2:
        raise ValueError(
            "Las gráficas están disponibles para una o dos variables."
        )

    for variable in variables:
        if variable not in symbols:
            raise ValueError(f"Variable no válida: {variable}")

    if len(variables) == 1:
        variable = symbols[variables[0]]

        x_values = np.linspace(-5, 5, 100)

        compiled_function = sp.lambdify(
            variable,
            function,
            modules=["numpy"]
        )

        y_values = compiled_function(x_values)

        y_values = np.asarray(y_values)

        if y_values.ndim == 0:
            y_values = np.full_like(x_values, y_values, dtype=float)

        y_values = np.broadcast_to(
            y_values, x_values.shape
        ).astype(float)

        y_values[~np.isfinite(y_values)] = np.nan

        return {
            "type": "2d",
            "x": x_values.tolist(),
            "y": y_values.tolist(),
            "expression": sp.latex(function),
            "variable": variables[0]
        }

    x_symbol = symbols[variables[0]]
    y_symbol = symbols[variables[1]]

    x_values = np.linspace(-5, 5, 40)
    y_values = np.linspace(-5, 5, 40)

    X, Y = np.meshgrid(x_values, y_values)

    compiled_function = sp.lambdify(
        (x_symbol, y_symbol),
        function,
        modules=["numpy"]
    )

    Z = np.asarray(compiled_function(X, Y))

    if Z.ndim == 0:
        Z = np.full_like(X, Z, dtype=float)

    Z = np.broadcast_to(Z, X.shape).astype(float)

    Z[~np.isfinite(Z)] = np.nan

    return {
        "type": "3d",
        "x": x_values.tolist(),
        "y": y_values.tolist(),
        "z": Z.tolist(),
        "expression": sp.latex(function),
        "variables": variables
    }