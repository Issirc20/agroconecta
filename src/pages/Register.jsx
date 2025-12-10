import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';
import { USER_ROLES, REGIONES_PERU } from '../utils/constants';
import { isValidEmail, isValidDNI, isValidRUC } from '../utils/helpers';
import './Auth.css';

export default function Register() {
    const [searchParams] = useSearchParams();
    const initialRole = searchParams.get('role') || '';

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        nombre: '',
        apellido: '',
        tipo_usuario: initialRole,
        documento: '',
        telefono: '',
        ubicacion_region: '',
        ubicacion_provincia: '',
        ubicacion_distrito: '',
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const { signUp } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = 'El correo electrónico es requerido';
        } else if (!isValidEmail(formData.email)) {
            newErrors.email = 'Correo electrónico inválido';
        }

        if (!formData.password) {
            newErrors.password = 'La contraseña es requerida';
        } else if (formData.password.length < 6) {
            newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
        }

        if (!formData.nombre) newErrors.nombre = 'El nombre es requerido';
        if (!formData.apellido) newErrors.apellido = 'El apellido es requerido';
        if (!formData.tipo_usuario) newErrors.tipo_usuario = 'Selecciona un tipo de usuario';

        if (formData.documento) {
            const isRUC = formData.documento.length === 11;
            const isDNI = formData.documento.length === 8;

            if (!isDNI && !isRUC) {
                newErrors.documento = 'Debe ser un DNI (8 dígitos) o RUC (11 dígitos)';
            } else if (isDNI && !isValidDNI(formData.documento)) {
                newErrors.documento = 'DNI inválido';
            } else if (isRUC && !isValidRUC(formData.documento)) {
                newErrors.documento = 'RUC inválido';
            }
        }

        if (!formData.ubicacion_region) newErrors.ubicacion_region = 'La región es requerida';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        setLoading(true);

        const { email, password, confirmPassword, ...userData } = formData;

        const { data, error } = await signUp(email, password, userData);

        if (error) {
            setErrors({ submit: error.message || 'Error al crear la cuenta. Intenta nuevamente.' });
            setLoading(false);
            return;
        }

        // Redirect to login or dashboard
        navigate('/login');
    };

    return (
        <div className="auth-page">
            <div className="auth-container register-container">
                <div className="auth-card register-card">
                    <div className="auth-header">
                        <h1>Crear Cuenta</h1>
                        <p>Únete a la comunidad de AgroConecta</p>
                    </div>

                    {errors.submit && (
                        <div className="alert alert-error">
                            {errors.submit}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        {/* User Type Selection */}
                        <div className="input-group">
                            <label className="input-label">
                                Tipo de Usuario <span className="input-required">*</span>
                            </label>
                            <div className="role-selector">
                                <label className={`role-option ${formData.tipo_usuario === USER_ROLES.PRODUCTOR ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="tipo_usuario"
                                        value={USER_ROLES.PRODUCTOR}
                                        checked={formData.tipo_usuario === USER_ROLES.PRODUCTOR}
                                        onChange={handleChange}
                                    />
                                    <span className="role-option-content">
                                        <span className="role-option-icon">🌾</span>
                                        <span className="role-option-label">Productor</span>
                                    </span>
                                </label>

                                <label className={`role-option ${formData.tipo_usuario === USER_ROLES.COMPRADOR ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="tipo_usuario"
                                        value={USER_ROLES.COMPRADOR}
                                        checked={formData.tipo_usuario === USER_ROLES.COMPRADOR}
                                        onChange={handleChange}
                                    />
                                    <span className="role-option-content">
                                        <span className="role-option-icon">🏪</span>
                                        <span className="role-option-label">Comprador</span>
                                    </span>
                                </label>

                                <label className={`role-option ${formData.tipo_usuario === USER_ROLES.EXPORTADOR ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="tipo_usuario"
                                        value={USER_ROLES.EXPORTADOR}
                                        checked={formData.tipo_usuario === USER_ROLES.EXPORTADOR}
                                        onChange={handleChange}
                                    />
                                    <span className="role-option-content">
                                        <span className="role-option-icon">🚢</span>
                                        <span className="role-option-label">Exportador</span>
                                    </span>
                                </label>
                            </div>
                            {errors.tipo_usuario && <span className="input-error-message">{errors.tipo_usuario}</span>}
                        </div>

                        {/* Personal Information */}
                        <div className="form-row">
                            <Input
                                label="Nombre"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                error={errors.nombre}
                                required
                            />

                            <Input
                                label="Apellido"
                                name="apellido"
                                value={formData.apellido}
                                onChange={handleChange}
                                error={errors.apellido}
                                required
                            />
                        </div>

                        <Input
                            label="Correo Electrónico"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            error={errors.email}
                            required
                        />

                        <div className="form-row">
                            <Input
                                label="Contraseña"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                error={errors.password}
                                required
                            />

                            <Input
                                label="Confirmar Contraseña"
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                error={errors.confirmPassword}
                                required
                            />
                        </div>

                        <div className="form-row">
                            <Input
                                label="DNI / RUC"
                                name="documento"
                                value={formData.documento}
                                onChange={handleChange}
                                error={errors.documento}
                                placeholder="12345678 o 12345678901"
                            />

                            <Input
                                label="Teléfono"
                                name="telefono"
                                type="tel"
                                value={formData.telefono}
                                onChange={handleChange}
                                placeholder="987654321"
                            />
                        </div>

                        {/* Location */}
                        <div className="input-group">
                            <label className="input-label">
                                Región <span className="input-required">*</span>
                            </label>
                            <select
                                className="input"
                                name="ubicacion_region"
                                value={formData.ubicacion_region}
                                onChange={handleChange}
                            >
                                <option value="">Selecciona una región</option>
                                {REGIONES_PERU.map(region => (
                                    <option key={region} value={region}>{region}</option>
                                ))}
                            </select>
                            {errors.ubicacion_region && <span className="input-error-message">{errors.ubicacion_region}</span>}
                        </div>

                        <div className="form-row">
                            <Input
                                label="Provincia"
                                name="ubicacion_provincia"
                                value={formData.ubicacion_provincia}
                                onChange={handleChange}
                                placeholder="Opcional"
                            />

                            <Input
                                label="Distrito"
                                name="ubicacion_distrito"
                                value={formData.ubicacion_distrito}
                                onChange={handleChange}
                                placeholder="Opcional"
                            />
                        </div>

                        <Button
                            type="submit"
                            fullWidth
                            loading={loading}
                            disabled={loading}
                        >
                            Crear Cuenta
                        </Button>
                    </form>

                    <div className="auth-footer">
                        <p>
                            ¿Ya tienes una cuenta?{' '}
                            <Link to="/login" className="auth-link">
                                Inicia sesión aquí
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
