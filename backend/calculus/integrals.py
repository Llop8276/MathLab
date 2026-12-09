import sympy as sp


def calculate_integral(
    expression,
    variables,
    limits=None
):
    x, y, z = sp.symbols("x y z")

    symbols = {
        "x": x,
        "y": y,
        "z": z
    }

    function = sp.sympify(expression)

    if not variables:
        raise ValueError("Debes especificar al menos una variable")

    if len(variables) > 3:
        raise ValueError("Máximo tres variables de integración")

    integration_variables = []

    for variable in variables:
        if variable not in symbols:
            raise ValueError(f"Variable no válida: {variable}")

        integration_variables.append(symbols[variable])

    # Integral indefinida
    if limits is None:
        result = sp.integrate(
            function,
            *integration_variables
        )

    # Integral definida
    else:
        if len(limits) != len(variables):
            raise ValueError("Los límites no coinciden con las variables")

        integration_limits = []

        for variable, bounds in zip(integration_variables, limits):
            if len(bounds) != 2:
                raise ValueError("Cada variable necesita límite inferior y superior")

            lower = sp.sympify(bounds[0])
            upper = sp.sympify(bounds[1])

            integration_limits.append(
                (variable, lower, upper)
            )

        result = sp.integrate(
            function,
            *integration_limits
        )

    return {
        "original": str(function),
        "variables": variables,
        "result": str(result),
        "latex": sp.latex(result)
    }