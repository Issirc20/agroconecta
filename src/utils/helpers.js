import { format, parseISO, formatDistance } from 'date-fns';
import { es } from 'date-fns/locale';

/**
 * Format a date string or Date object to a readable format
 */
export const formatDate = (date, formatStr = 'dd/MM/yyyy') => {
    if (!date) return '';
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr, { locale: es });
};

/**
 * Format a date to relative time (e.g., "hace 2 días")
 */
export const formatRelativeTime = (date) => {
    if (!date) return '';
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return formatDistance(dateObj, new Date(), { addSuffix: true, locale: es });
};

/**
 * Format currency in Peruvian Soles
 */
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN',
    }).format(amount);
};

/**
 * Format number with thousands separator
 */
export const formatNumber = (number, decimals = 0) => {
    return new Intl.NumberFormat('es-PE', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(number);
};

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate Peruvian DNI (8 digits)
 */
export const isValidDNI = (dni) => {
    const dniRegex = /^\d{8}$/;
    return dniRegex.test(dni);
};

/**
 * Validate Peruvian RUC (11 digits)
 */
export const isValidRUC = (ruc) => {
    const rucRegex = /^\d{11}$/;
    return rucRegex.test(ruc);
};

/**
 * Truncate text to a maximum length
 */
export const truncateText = (text, maxLength = 100) => {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

/**
 * Get initials from a name
 */
export const getInitials = (name) => {
    if (!name) return '';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

/**
 * Calculate percentage
 */
export const calculatePercentage = (value, total) => {
    if (!total || total === 0) return 0;
    return Math.round((value / total) * 100);
};

/**
 * Generate a random color for avatars
 */
export const getRandomColor = () => {
    const colors = [
        '#22c55e', '#16a34a', '#15803d',
        '#eab308', '#ca8a04', '#a16207',
        '#3b82f6', '#2563eb', '#1d4ed8',
        '#ef4444', '#dc2626', '#b91c1c',
    ];
    return colors[Math.floor(Math.random() * colors.length)];
};

/**
 * Debounce function
 */
export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * Check if user has specific role
 */
export const hasRole = (user, role) => {
    return user?.tipo_usuario === role;
};

/**
 * Get status color based on status type
 */
export const getStatusColor = (status) => {
    const statusColors = {
        // Order statuses
        pendiente: '#f59e0b',
        aceptado: '#3b82f6',
        en_transporte: '#8b5cf6',
        entregado: '#22c55e',
        cancelado: '#ef4444',

        // Lote statuses
        borrador: '#6b7280',
        publicado: '#22c55e',
        reservado: '#f59e0b',
        vendido: '#3b82f6',

        // Convocatoria statuses
        abierta: '#22c55e',
        cerrada: '#6b7280',
        cancelada: '#ef4444',

        // Aporte statuses
        propuesto: '#f59e0b',
        aceptado: '#22c55e',
        rechazado: '#ef4444',
    };

    return statusColors[status] || '#6b7280';
};
