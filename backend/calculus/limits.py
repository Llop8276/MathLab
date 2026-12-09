import sympy as sp


def calculate_limit(expression, variables, point):

    symbols = {
        "x": sp.Symbol("x"),
        "y": sp.Symbol("y"),
        "z": sp.Symbol("z")
    }

    function = sp.sympify(expression)

    substitutions = {}

    for variable, value in zip(variables, point):
        if variable not in symbols:
            raise ValueError(f"Variable no válida: {variable}")

        substitutions[symbols[variable]] = sp.sympify(value)

    result = function.subs(substitutions)

    # Comprobar si la sustitución directa produce una indeterminación
    if result in (sp.nan, sp.zoo):
        return {
            "original": str(function),
            "result": "Limit does not exist",
            "latex": r"\text{El límite no existe o es indeterminado}"
        }

    return {
        "original": str(function),
        "result": str(result),
        "latex": sp.latex(result)
    }