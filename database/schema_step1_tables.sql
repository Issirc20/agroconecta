-- ============================================
-- PASO 1: Crear Extensiones y Tablas
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- PROFILES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  apellido TEXT NOT NULL,
  tipo_usuario TEXT NOT NULL CHECK (tipo_usuario IN ('productor', 'comprador', 'exportador', 'admin')),
  documento TEXT,
  telefono TEXT,
  ubicacion_region TEXT NOT NULL,
  ubicacion_provincia TEXT,
  ubicacion_distrito TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- PRODUCTOS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS productos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre TEXT NOT NULL,
  categoria TEXT NOT NULL,
  unidad_medida TEXT NOT NULL DEFAULT 'kg',
  descripcion TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- LOTES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS lotes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  productor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  producto_id UUID NOT NULL REFERENCES productos(id),
  cantidad_disponible NUMERIC NOT NULL CHECK (cantidad_disponible >= 0),
  unidad_medida TEXT NOT NULL DEFAULT 'kg',
  precio_objetivo NUMERIC NOT NULL CHECK (precio_objetivo >= 0),
  fecha_disponibilidad DATE,
  tipo_mercado TEXT NOT NULL DEFAULT 'nacional' CHECK (tipo_mercado IN ('nacional', 'exportacion', 'ambos')),
  tipo_produccion TEXT DEFAULT 'convencional' CHECK (tipo_produccion IN ('convencional', 'organico', 'fair_trade')),
  estado TEXT NOT NULL DEFAULT 'borrador' CHECK (estado IN ('borrador', 'publicado', 'reservado', 'vendido')),
  descripcion TEXT,
  imagen_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- PEDIDOS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS pedidos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  comprador_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  estado TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'aceptado', 'en_transporte', 'entregado', 'cancelado')),
  fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  fecha_entrega DATE,
  lugar_entrega TEXT,
  metodo_pago TEXT,
  estado_pago TEXT DEFAULT 'pendiente' CHECK (estado_pago IN ('pendiente', 'pagado', 'cancelado')),
  nota TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- PEDIDO_ITEMS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS pedido_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pedido_id UUID NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
  lote_id UUID NOT NULL REFERENCES lotes(id),
  cantidad NUMERIC NOT NULL CHECK (cantidad > 0),
  precio_acordado NUMERIC NOT NULL CHECK (precio_acordado >= 0),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- CONVOCATORIAS_EXPORTACION TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS convocatorias_exportacion (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  exportador_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  producto_id UUID NOT NULL REFERENCES productos(id),
  cantidad_objetivo NUMERIC NOT NULL CHECK (cantidad_objetivo > 0),
  unidad_medida TEXT NOT NULL DEFAULT 'tonelada',
  precio_referencial NUMERIC CHECK (precio_referencial >= 0),
  requisitos_calidad TEXT,
  lugar_acopio TEXT,
  fecha_limite DATE NOT NULL,
  estado TEXT NOT NULL DEFAULT 'abierta' CHECK (estado IN ('abierta', 'cerrada', 'cancelada')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- APORTES_CONVOCATORIA TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS aportes_convocatoria (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  convocatoria_id UUID NOT NULL REFERENCES convocatorias_exportacion(id) ON DELETE CASCADE,
  lote_id UUID NOT NULL REFERENCES lotes(id) ON DELETE CASCADE,
  cantidad_comprometida NUMERIC NOT NULL CHECK (cantidad_comprometida > 0),
  estado TEXT NOT NULL DEFAULT 'propuesto' CHECK (estado IN ('propuesto', 'aceptado', 'rechazado')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- MENSAJES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS mensajes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  remitente_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  destinatario_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  contenido TEXT NOT NULL,
  fecha_envio TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  leido BOOLEAN DEFAULT FALSE
);

-- ============================================
-- CALIFICACIONES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS calificaciones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  emisor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  receptor_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  pedido_id UUID REFERENCES pedidos(id) ON DELETE SET NULL,
  puntaje INTEGER NOT NULL CHECK (puntaje >= 1 AND puntaje <= 5),
  comentario TEXT,
  fecha TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(emisor_id, pedido_id)
);

-- ============================================
-- SEED DATA
-- ============================================
INSERT INTO productos (nombre, categoria, unidad_medida, descripcion) VALUES
  ('Papa', 'Tubérculos', 'kg', 'Papa común'),
  ('Papa Nativa', 'Tubérculos', 'kg', 'Variedades nativas de papa'),
  ('Maíz', 'Cereales', 'kg', 'Maíz amarillo duro'),
  ('Quinua', 'Granos Andinos', 'kg', 'Quinua blanca'),
  ('Haba', 'Legumbres', 'kg', 'Haba verde'),
  ('Trigo', 'Cereales', 'kg', 'Trigo común'),
  ('Cebada', 'Cereales', 'kg', 'Cebada'),
  ('Kiwicha', 'Granos Andinos', 'kg', 'Amaranto o kiwicha'),
  ('Cañihua', 'Granos Andinos', 'kg', 'Cañihua')
ON CONFLICT DO NOTHING;
