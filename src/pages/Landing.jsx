import { Link } from 'react-router-dom';
import './Landing.css';
import Button from '../components/UI/Button';

export default function Landing() {
    return (
        <div className="landing">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background"></div>
                <div className="container hero-content">
                    <div className="hero-text">
                        <h1 className="hero-title animate-fadeIn">
                            Conectando el Campo Peruano con el Mundo
                        </h1>
                        <p className="hero-subtitle animate-fadeIn">
                            AgroConecta es el marketplace B2B que une a pequeños productores rurales
                            con compradores y exportadores, eliminando intermediarios y maximizando ganancias.
                        </p>
                        <div className="hero-buttons animate-fadeIn">
                            <Link to="/register">
                                <Button size="large">Comenzar Ahora</Button>
                            </Link>
                            <Link to="/products">
                                <Button variant="outline" size="large">Explorar Productos</Button>
                            </Link>
                        </div>
                    </div>
                    <div className="hero-image">
                        <div className="hero-card glass">
                            <div className="hero-stat">
                                <div className="stat-value">500+</div>
                                <div className="stat-label">Productores</div>
                            </div>
                            <div className="hero-stat">
                                <div className="stat-value">20+</div>
                                <div className="stat-label">Regiones</div>
                            </div>
                            <div className="hero-stat">
                                <div className="stat-value">100+</div>
                                <div className="stat-label">Toneladas</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Role Selection Section */}
            <section className="roles-section">
                <div className="container">
                    <h2 className="section-title">¿Quién Eres?</h2>
                    <p className="section-subtitle">
                        Selecciona tu perfil y descubre cómo AgroConecta puede ayudarte
                    </p>

                    <div className="roles-grid">
                        <Link to="/register?role=productor" className="role-card">
                            <div className="role-icon">🌾</div>
                            <h3>Soy Productor</h3>
                            <p>
                                Vende tus productos directamente a compradores y exportadores.
                                Únete a otros productores para exportar en volumen.
                            </p>
                            <div className="role-benefits">
                                <div className="benefit">✓ Mejores precios</div>
                                <div className="benefit">✓ Sin intermediarios</div>
                                <div className="benefit">✓ Exportación grupal</div>
                            </div>
                        </Link>

                        <Link to="/register?role=comprador" className="role-card">
                            <div className="role-icon">🏪</div>
                            <h3>Soy Comprador</h3>
                            <p>
                                Encuentra productos frescos y de calidad directamente de los productores.
                                Ideal para restaurantes, mercados y hoteles.
                            </p>
                            <div className="role-benefits">
                                <div className="benefit">✓ Productos frescos</div>
                                <div className="benefit">✓ Precios directos</div>
                                <div className="benefit">✓ Trazabilidad</div>
                            </div>
                        </Link>

                        <Link to="/register?role=exportador" className="role-card">
                            <div className="role-icon">🚢</div>
                            <h3>Soy Exportador</h3>
                            <p>
                                Consolida la oferta de múltiples productores para cumplir
                                grandes volúmenes de exportación.
                            </p>
                            <div className="role-benefits">
                                <div className="benefit">✓ Volumen garantizado</div>
                                <div className="benefit">✓ Calidad certificada</div>
                                <div className="benefit">✓ Gestión simplificada</div>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="how-it-works">
                <div className="container">
                    <h2 className="section-title">¿Cómo Funciona?</h2>

                    <div className="steps-grid">
                        <div className="step">
                            <div className="step-number">1</div>
                            <h3>Regístrate</h3>
                            <p>Crea tu cuenta como productor, comprador o exportador en minutos.</p>
                        </div>

                        <div className="step">
                            <div className="step-number">2</div>
                            <h3>Publica o Busca</h3>
                            <p>Productores publican sus lotes. Compradores buscan productos.</p>
                        </div>

                        <div className="step">
                            <div className="step-number">3</div>
                            <h3>Conecta</h3>
                            <p>Negocia directamente o únete a convocatorias de exportación.</p>
                        </div>

                        <div className="step">
                            <div className="step-number">4</div>
                            <h3>Vende y Crece</h3>
                            <p>Completa transacciones seguras y construye tu reputación.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Características Principales</h2>

                    <div className="features-grid">
                        <div className="feature">
                            <div className="feature-icon">📊</div>
                            <h3>Transparencia Total</h3>
                            <p>Precios claros, trazabilidad completa y calificaciones de usuarios.</p>
                        </div>

                        <div className="feature">
                            <div className="feature-icon">🤝</div>
                            <h3>Exportación Grupal</h3>
                            <p>Productores se unen para cumplir grandes volúmenes de exportación.</p>
                        </div>

                        <div className="feature">
                            <div className="feature-icon">💬</div>
                            <h3>Comunicación Directa</h3>
                            <p>Chat integrado para negociar términos y coordinar entregas.</p>
                        </div>

                        <div className="feature">
                            <div className="feature-icon">📈</div>
                            <h3>Estadísticas</h3>
                            <p>Analiza tus ventas, compras y tendencias del mercado.</p>
                        </div>

                        <div className="feature">
                            <div className="feature-icon">🔒</div>
                            <h3>Seguro y Confiable</h3>
                            <p>Sistema de calificaciones y verificación de usuarios.</p>
                        </div>

                        <div className="feature">
                            <div className="feature-icon">🌍</div>
                            <h3>Alcance Nacional</h3>
                            <p>Conecta con compradores en todo el Perú y exportadores internacionales.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>¿Listo para Transformar tu Negocio Agrícola?</h2>
                        <p>Únete a cientos de productores, compradores y exportadores que ya confían en AgroConecta</p>
                        <Link to="/register">
                            <Button size="large">Crear Cuenta Gratis</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h3>AgroConecta</h3>
                            <p>Conectando el campo peruano con el mundo</p>
                        </div>
                        <div className="footer-section">
                            <h4>Enlaces</h4>
                            <Link to="/products">Productos</Link>
                            <Link to="/login">Iniciar Sesión</Link>
                            <Link to="/register">Registrarse</Link>
                        </div>
                        <div className="footer-section">
                            <h4>Contacto</h4>
                            <p>info@agroconecta.pe</p>
                            <p>Lima, Perú</p>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2024 AgroConecta. Todos los derechos reservados.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
