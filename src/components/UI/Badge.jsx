import './Badge.css';
import { getStatusColor } from '../../utils/helpers';

export default function Badge({ children, variant = 'default', status }) {
    const style = status ? { backgroundColor: getStatusColor(status) } : {};

    return (
        <span className={`badge badge-${variant}`} style={style}>
            {children}
        </span>
    );
}
