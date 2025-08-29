import "./Custombutton.css";

const Custombutton = ({
  texto,
  onClick,
  unaFuncion,          // compatibilidad con código existente
  type = "button",
  disabled = false,
  isLoading = false,
  className = "",
}) => {
  const handleClick = (e) => {
    if (disabled || isLoading) return;
    const handler = onClick || unaFuncion;
    if (typeof handler === "function") handler(e);
  };

  return (
    <button
      type={type}
      className={`custom-btn ${className} ${disabled ? "is-disabled" : ""}`}
      onClick={handleClick}
      disabled={disabled || isLoading}
      aria-busy={isLoading ? "true" : "false"}
    >
      {isLoading ? "Procesando..." : texto}
    </button>
  );
};

export default Custombutton;

