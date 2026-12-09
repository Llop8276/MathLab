from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from calculus.derivatives import calculate_derivative
from calculus.limits import calculate_limit
from calculus.integrals import calculate_integral
from calculus.graphs import generate_graph
from fastapi import Request

app = FastAPI(
    title="MathLab API",
    description="Motor matemático de cálculo multivariable",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "MathLab API funcionando"
    }


@app.post("/derivatives")
def derivatives(data: dict):

    try:
        expression = data["expression"]
        variable = data["variable"]
        order = data.get("order", 1)

        result = calculate_derivative(
            expression,
            variable,
            order
        )

        return result

    except (ValueError, KeyError, TypeError) as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

@app.post("/limits")
def limits(data: dict):

    try:
        expression = data["expression"]
        variables = data["variables"]
        point = data["point"]

        if len(variables) != len(point):
            raise ValueError("La cantidad de variables y puntos debe coincidir")

        result = calculate_limit(
            expression,
            variables,
            point
        )

        return result

    except (ValueError, KeyError, TypeError) as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

@app.post("/integrals")
def integrals(data: dict):

    try:
        expression = data["expression"]
        variables = data["variables"]
        limits = data.get("limits")

        result = calculate_integral(
            expression,
            variables,
            limits
        )

        return result

    except (ValueError, KeyError, TypeError) as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
        
@app.post("/graphs")
async def create_graph(request: Request):
    try:
        data = await request.json()

        expression = data.get("expression")
        variables = data.get("variables", ["x"])

        if not expression:
            raise ValueError("Debes introducir una función.")

        result = generate_graph(expression, variables)

        return result

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )