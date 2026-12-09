function FunctionInput({ value, onChange }) {
  return (
    <div className="function-input">
      <label htmlFor="math-function">Función matemática</label>

      <input
        id="math-function"
        type="text"
        placeholder="Ej. x^2*y + 3*x*y^2"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <span>Utiliza ^ para exponentes y * para multiplicaciones.</span>
    </div>
  );
}

export default FunctionInput;
