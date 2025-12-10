// User Roles
export const USER_ROLES = {
    PRODUCTOR: 'productor',
    COMPRADOR: 'comprador',
    EXPORTADOR: 'exportador',
    ADMIN: 'admin',
};

// Product Categories (common Peruvian agricultural products)
export const PRODUCT_CATEGORIES = {
    TUBERCULOS: 'Tubérculos',
    CEREALES: 'Cereales',
    LEGUMBRES: 'Legumbres',
    FRUTAS: 'Frutas',
    HORTALIZAS: 'Hortalizas',
    GRANOS_ANDINOS: 'Granos Andinos',
};

// Common Products
export const COMMON_PRODUCTS = [
    { id: 'papa', name: 'Papa', category: PRODUCT_CATEGORIES.TUBERCULOS },
    { id: 'papa_nativa', name: 'Papa Nativa', category: PRODUCT_CATEGORIES.TUBERCULOS },
    { id: 'maiz', name: 'Maíz', category: PRODUCT_CATEGORIES.CEREALES },
    { id: 'quinua', name: 'Quinua', category: PRODUCT_CATEGORIES.GRANOS_ANDINOS },
    { id: 'haba', name: 'Haba', category: PRODUCT_CATEGORIES.LEGUMBRES },
    { id: 'trigo', name: 'Trigo', category: PRODUCT_CATEGORIES.CEREALES },
    { id: 'cebada', name: 'Cebada', category: PRODUCT_CATEGORIES.CEREALES },
    { id: 'kiwicha', name: 'Kiwicha', category: PRODUCT_CATEGORIES.GRANOS_ANDINOS },
    { id: 'cañihua', name: 'Cañihua', category: PRODUCT_CATEGORIES.GRANOS_ANDINOS },
];

// Order Statuses
export const ORDER_STATUS = {
    PENDIENTE: 'pendiente',
    ACEPTADO: 'aceptado',
    EN_TRANSPORTE: 'en_transporte',
    ENTREGADO: 'entregado',
    CANCELADO: 'cancelado',
};

export const ORDER_STATUS_LABELS = {
    [ORDER_STATUS.PENDIENTE]: 'Pendiente',
    [ORDER_STATUS.ACEPTADO]: 'Aceptado',
    [ORDER_STATUS.EN_TRANSPORTE]: 'En Transporte',
    [ORDER_STATUS.ENTREGADO]: 'Entregado',
    [ORDER_STATUS.CANCELADO]: 'Cancelado',
};

// Lote Statuses
export const LOTE_STATUS = {
    BORRADOR: 'borrador',
    PUBLICADO: 'publicado',
    RESERVADO: 'reservado',
    VENDIDO: 'vendido',
};

export const LOTE_STATUS_LABELS = {
    [LOTE_STATUS.BORRADOR]: 'Borrador',
    [LOTE_STATUS.PUBLICADO]: 'Publicado',
    [LOTE_STATUS.RESERVADO]: 'Reservado',
    [LOTE_STATUS.VENDIDO]: 'Vendido',
};

// Market Types
export const MARKET_TYPES = {
    NACIONAL: 'nacional',
    EXPORTACION: 'exportacion',
    AMBOS: 'ambos',
};

export const MARKET_TYPE_LABELS = {
    [MARKET_TYPES.NACIONAL]: 'Nacional',
    [MARKET_TYPES.EXPORTACION]: 'Exportación',
    [MARKET_TYPES.AMBOS]: 'Nacional y Exportación',
};

// Convocatoria Statuses
export const CONVOCATORIA_STATUS = {
    ABIERTA: 'abierta',
    CERRADA: 'cerrada',
    CANCELADA: 'cancelada',
};

export const CONVOCATORIA_STATUS_LABELS = {
    [CONVOCATORIA_STATUS.ABIERTA]: 'Abierta',
    [CONVOCATORIA_STATUS.CERRADA]: 'Cerrada',
    [CONVOCATORIA_STATUS.CANCELADA]: 'Cancelada',
};

// Aporte Statuses
export const APORTE_STATUS = {
    PROPUESTO: 'propuesto',
    ACEPTADO: 'aceptado',
    RECHAZADO: 'rechazado',
};

export const APORTE_STATUS_LABELS = {
    [APORTE_STATUS.PROPUESTO]: 'Propuesto',
    [APORTE_STATUS.ACEPTADO]: 'Aceptado',
    [APORTE_STATUS.RECHAZADO]: 'Rechazado',
};

// Unit Measures
export const UNIT_MEASURES = {
    KG: 'kg',
    TONELADA: 'tonelada',
    SACO: 'saco',
    QUINTAL: 'quintal',
};

export const UNIT_MEASURE_LABELS = {
    [UNIT_MEASURES.KG]: 'Kilogramos',
    [UNIT_MEASURES.TONELADA]: 'Toneladas',
    [UNIT_MEASURES.SACO]: 'Sacos',
    [UNIT_MEASURES.QUINTAL]: 'Quintales',
};

// Peruvian Regions
export const REGIONES_PERU = [
    'Amazonas',
    'Áncash',
    'Apurímac',
    'Arequipa',
    'Ayacucho',
    'Cajamarca',
    'Callao',
    'Cusco',
    'Huancavelica',
    'Huánuco',
    'Ica',
    'Junín',
    'La Libertad',
    'Lambayeque',
    'Lima',
    'Loreto',
    'Madre de Dios',
    'Moquegua',
    'Pasco',
    'Piura',
    'Puno',
    'San Martín',
    'Tacna',
    'Tumbes',
    'Ucayali',
];

// Production Types
export const PRODUCTION_TYPES = {
    CONVENCIONAL: 'convencional',
    ORGANICO: 'organico',
    FAIR_TRADE: 'fair_trade',
};

export const PRODUCTION_TYPE_LABELS = {
    [PRODUCTION_TYPES.CONVENCIONAL]: 'Convencional',
    [PRODUCTION_TYPES.ORGANICO]: 'Orgánico',
    [PRODUCTION_TYPES.FAIR_TRADE]: 'Fair Trade',
};
