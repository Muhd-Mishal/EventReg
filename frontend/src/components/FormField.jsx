function FormField({ label, name, type = 'text', value, onChange, error, placeholder }) {
  return (
    <label className="form-field" htmlFor={name}>
      <span>{label}</span>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <small className="error-text">{error}</small>}
    </label>
  );
}

export default FormField;
