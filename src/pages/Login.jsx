import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';
import './Auth.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signIn } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const { data, error: signInError } = await signIn(email, password);

        if (signInError) {
            console.error('Error de login:', signInError);
            setError(`Error: ${signInError.message || 'Credenciales inválidas'}`);
            setLoading(false);
            return;
        }

        // Redirect based on user role (will be handled by App.jsx routing)
        navigate('/dashboard');
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <h1>Bienvenido de Nuevo</h1>
                        <p>Inicia sesión en tu cuenta de AgroConecta</p>
                    </div>

                    {error && (
                        <div className="alert alert-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <Input
                            label="Correo Electrónico"
                            type="email"
                            placeholder="tu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <Input
                            label="Contraseña"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <Button
                            type="submit"
                            fullWidth
                            loading={loading}
                            disabled={loading}
                        >
                            Iniciar Sesión
                        </Button>
                    </form>

                    <div className="auth-footer">
                        <p>
                            ¿No tienes una cuenta?{' '}
                            <Link to="/register" className="auth-link">
                                Regístrate aquí
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="auth-side">
                    <div className="auth-side-content">
                        <h2>Conecta con el Mercado Agrícola</h2>
                        <p>
                            Accede a tu dashboard para gestionar tus productos, pedidos y conectar
                            con productores y compradores en todo el Perú.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
