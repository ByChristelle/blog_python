const BaseInput = ({ label, type = "text", value, onChange, name }) => {
    return (
      <div>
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