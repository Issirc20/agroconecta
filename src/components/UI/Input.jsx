import './Input.css';

export default function Input({
    label,
    error,
    type = 'text',
    placeholder,
    value,
    onChange,
    required = false,
    disabled = false,
    ...props
}) {
    return (
        <div className="input-group">
            {label && (
                <label className="input-label">
                    {label}
                    {required && <span className="input-required">*</span>}
                </label>
            )}
            <input
                type={type}
                className={`input ${error ? 'input-error' : ''}`}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                disabled={disabled}
                {...props}
            />
            {error && <span className="input-error-message">{error}</span>}
        </div>
    );
}
