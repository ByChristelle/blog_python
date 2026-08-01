const BaseButton = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`base-button ${className}`.trim()}
    >
      {children}
    </button>
  );
};

export default BaseButton;
