// src/components/InputField.jsx
const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder,
}) => {
  const baseStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginBottom: "8px",
    fontSize: "14px",
    transition: "0.2s",
  };

  const errorStyle = {
    border: "1px solid red",
    backgroundColor: "#FFECEC",
  };

  const successStyle = {
    border: "1px solid green",
    backgroundColor: "#E6FFE6",
  };

  const getInputStyle = () => {
    if (!touched) return baseStyle;
    if (error) return { ...baseStyle, ...errorStyle };
    return { ...baseStyle, ...successStyle };
  };

  return (
    <div style={{ marginBottom: "15px" }}>
      <label style={{ fontWeight: "600", fontSize: "14px" }}>{label}</label>
      <input
        name={name}
        type={type}
        style={getInputStyle()}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
      />
      {touched && error && (
        <p style={{ color: "red", margin: "4px 0 0 4px", fontSize: "12px" }}>
          {error}
        </p>
      )}
    </div>
  );
};

export default InputField;
