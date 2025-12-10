import './Card.css';

export default function Card({ children, className = '', hover = false, onClick }) {
    const cardClass = `card ${hover ? 'card-hover' : ''} ${className}`;

    return (
        <div className={cardClass} onClick={onClick}>
            {children}
        </div>
    );
}

export function CardHeader({ children, className = '' }) {
    return <div className={`card-header ${className}`}>{children}</div>;
}

export function CardBody({ children, className = '' }) {
    return <div className={`card-body ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
    return <div className={`card-footer ${className}`}>{children}</div>;
}
