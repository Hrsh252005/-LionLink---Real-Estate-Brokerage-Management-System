export function Input({ label, name, type = 'text', value, onChange, error, multiline = false, required = false }) {
  return (
    <div className="form-group">
      {label && <label htmlFor={name}>{label}</label>}
      {multiline ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          rows={4}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
        />
      )}
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}