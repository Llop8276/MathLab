import sympy as sp


def calculate_derivative(expression, variable, order=1):
    x, y, z = sp.symbols("x y z")
    variables = {"x": x, "y": y, "z": z}

    if variable not in variables:
        raise ValueError("Variable no válida")

    if order < 1:
        raise ValueError("El orden debe ser mayor o igual a 1")

    function = sp.sympify(expression)
    symbol = variables[variable]

    steps = []

    # Expresión original
    steps.append({
        "title": "Función original",
        "description": "Identificamos la función que vamos a derivar.",
        "latex": sp.latex(function)
    })

    result = function

    # Aplicamos la derivada según el orden solicitado
    for current_order in range(1, order + 1):

        expanded = sp.expand(result)

        # Comprobamos si es un polinomio respecto a la variable
        try:
            polynomial = sp.Poly(expanded, symbol)
        except sp.PolynomialError:
            polynomial = None

        if polynomial is None:
            result = sp.diff(result, symbol)

            steps.append({
                "title": f"Derivada de orden {current_order}",
                "description": (
                    "Se aplicó la derivación simbólica. "
                    "El procedimiento detallado todavía no está "
                    "disponible para este tipo de expresión."
                ),
                "latex": sp.latex(result)
            })

            continue

        terms = sp.Add.make_args(expanded)
        derived_terms = []

        steps.append({
            "title": f"Derivada de orden {current_order}",
            "description": (
                f"Derivamos término por término respecto a "
                f"{variable}. Las demás variables se consideran constantes."
            ),
            "latex": sp.latex(expanded)
        })

        for term in terms:
            exponent = term.as_powers_dict().get(symbol, 0)
            coefficient = sp.simplify(term / symbol**exponent)

            if exponent == 0:
                derived = sp.Integer(0)

                description = (
                    f"El término no contiene {variable}, "
                    "por lo tanto su derivada es cero."
                )

            else:
                derived = sp.simplify(
                    coefficient * exponent * symbol**(exponent - 1)
                )

                description = (
                    f"Aplicamos la regla de la potencia: "
                    f"multiplicamos por el exponente {exponent} "
                    f"y restamos uno al exponente."
                )

            derived_terms.append(derived)

            steps.append({
                "title": f"Derivamos el término {sp.latex(term)}",
                "description": description,
                "latex": (
                    sp.latex(term)
                    + " \\longrightarrow "
                    + sp.latex(derived)
                )
            })

        result = sp.simplify(sum(derived_terms))

        steps.append({
            "title": "Simplificamos",
            "description": "Sumamos los términos derivados.",
            "latex": sp.latex(result)
        })

    return {
        "original": str(function),
        "variable": variable,
        "order": order,
        "result": str(result),
        "latex": sp.latex(result),
        "steps": steps
    }