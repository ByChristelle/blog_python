const BaseInput = ({
  label,
  type = "text",
  value,
  onChange,
  name,
  className = "",
}) => {
  return (
    <div className={`base-input ${className}`.trim()}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default BaseInput;
