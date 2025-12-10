-- ============================================
-- AgroConecta Database Schema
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

-- RLS Policies for profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- ============================================
-- PRODUCTOS TABLE (Product Catalog)
-- ============================================
CREATE TABLE IF NOT EXISTS productos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nombre TEXT NOT NULL,
  categoria TEXT NOT NULL,
  unidad_medida TEXT NOT NULL DEFAULT 'kg',
  descripcion TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policies for productos
ALTER TABLE productos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are viewable by everyone"
  ON productos FOR SELECT
  USING (true);

CREATE POLICY "Only admins can insert products"
  ON productos FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND tipo_usuario = 'admin'
    )
  );

-- ============================================
-- LOTES TABLE (Producer Inventory)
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

-- RLS Policies for lotes
ALTER TABLE lotes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published lotes are viewable by everyone"
  ON lotes FOR SELECT
  USING (estado = 'publicado' OR productor_id = auth.uid());

CREATE POLICY "Producers can insert their own lotes"
  ON lotes FOR INSERT
  WITH CHECK (
    productor_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND tipo_usuario = 'productor'
    )
  );

CREATE POLICY "Producers can update their own lotes"
  ON lotes FOR UPDATE
  USING (productor_id = auth.uid());

CREATE POLICY "Producers can delete their own lotes"
  ON lotes FOR DELETE
  USING (productor_id = auth.uid());

-- ============================================
-- PEDIDOS TABLE (Orders)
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

-- RLS Policies for pedidos
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own orders"
  ON pedidos FOR SELECT
  USING (
    comprador_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM pedido_items pi
      JOIN lotes l ON pi.lote_id = l.id
      WHERE pi.pedido_id = pedidos.id AND l.productor_id = auth.uid()
    )
  );

CREATE POLICY "Buyers can create orders"
  ON pedidos FOR INSERT
  WITH CHECK (
    comprador_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND tipo_usuario IN ('comprador', 'exportador')
    )
  );

CREATE POLICY "Buyers can update their own orders"
  ON pedidos FOR UPDATE
  USING (comprador_id = auth.uid());

-- ============================================
-- PEDIDO_ITEMS TABLE (Order Line Items)
-- ============================================
CREATE TABLE IF NOT EXISTS pedido_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pedido_id UUID NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
  lote_id UUID NOT NULL REFERENCES lotes(id),
  cantidad NUMERIC NOT NULL CHECK (cantidad > 0),
  precio_acordado NUMERIC NOT NULL CHECK (precio_acordado >= 0),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policies for pedido_items
ALTER TABLE pedido_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view order items for their orders"
  ON pedido_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM pedidos p
      WHERE p.id = pedido_items.pedido_id AND (
        p.comprador_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM lotes l
          WHERE l.id = pedido_items.lote_id AND l.productor_id = auth.uid()
        )
      )
    )
  );

CREATE POLICY "Buyers can insert order items"
  ON pedido_items FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM pedidos
      WHERE id = pedido_id AND comprador_id = auth.uid()
    )
  );

-- ============================================
-- CONVOCATORIAS_EXPORTACION TABLE (Export Calls)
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

-- RLS Policies for convocatorias_exportacion
ALTER TABLE convocatorias_exportacion ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Open convocatorias are viewable by everyone"
  ON convocatorias_exportacion FOR SELECT
  USING (estado = 'abierta' OR exportador_id = auth.uid());

CREATE POLICY "Exporters can create convocatorias"
  ON convocatorias_exportacion FOR INSERT
  WITH CHECK (
    exportador_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND tipo_usuario = 'exportador'
    )
  );

CREATE POLICY "Exporters can update their own convocatorias"
  ON convocatorias_exportacion FOR UPDATE
  USING (exportador_id = auth.uid());

-- ============================================
-- APORTES_CONVOCATORIA TABLE (Convocatoria Contributions)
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

-- RLS Policies for aportes_convocatoria
ALTER TABLE aportes_convocatoria ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view aportes for their convocatorias or lotes"
  ON aportes_convocatoria FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM convocatorias_exportacion c
      WHERE c.id = convocatoria_id AND c.exportador_id = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM lotes l
      WHERE l.id = lote_id AND l.productor_id = auth.uid()
    )
  );

CREATE POLICY "Producers can create aportes"
  ON aportes_convocatoria FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM lotes l
      WHERE l.id = lote_id AND l.productor_id = auth.uid()
    )
  );

CREATE POLICY "Exporters can update aportes for their convocatorias"
  ON aportes_convocatoria FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM convocatorias_exportacion c
      WHERE c.id = convocatoria_id AND c.exportador_id = auth.uid()
    )
  );

-- ============================================
-- MENSAJES TABLE (Messages)
-- ============================================
CREATE TABLE IF NOT EXISTS mensajes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  remitente_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  destinatario_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  contenido TEXT NOT NULL,
  fecha_envio TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  leido BOOLEAN DEFAULT FALSE
);

-- RLS Policies for mensajes
ALTER TABLE mensajes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own messages"
  ON mensajes FOR SELECT
  USING (remitente_id = auth.uid() OR destinatario_id = auth.uid());

CREATE POLICY "Users can send messages"
  ON mensajes FOR INSERT
  WITH CHECK (remitente_id = auth.uid());

CREATE POLICY "Users can update messages they received"
  ON mensajes FOR UPDATE
  USING (destinatario_id = auth.uid());

-- ============================================
-- CALIFICACIONES TABLE (Ratings)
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

-- RLS Policies for calificaciones
ALTER TABLE calificaciones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Ratings are viewable by everyone"
  ON calificaciones FOR SELECT
  USING (true);

CREATE POLICY "Users can create ratings for completed orders"
  ON calificaciones FOR INSERT
  WITH CHECK (
    emisor_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM pedidos p
      WHERE p.id = pedido_id AND p.estado = 'entregado' AND
      (p.comprador_id = auth.uid() OR
       EXISTS (
         SELECT 1 FROM pedido_items pi
         JOIN lotes l ON pi.lote_id = l.id
         WHERE pi.pedido_id = p.id AND l.productor_id = auth.uid()
       ))
    )
  );

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_lotes_updated_at BEFORE UPDATE ON lotes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pedidos_updated_at BEFORE UPDATE ON pedidos
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_convocatorias_updated_at BEFORE UPDATE ON convocatorias_exportacion
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_aportes_updated_at BEFORE UPDATE ON aportes_convocatoria
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- INDEXES for Performance
-- ============================================

CREATE INDEX idx_lotes_productor ON lotes(productor_id);
CREATE INDEX idx_lotes_producto ON lotes(producto_id);
CREATE INDEX idx_lotes_estado ON lotes(estado);
CREATE INDEX idx_pedidos_comprador ON pedidos(comprador_id);
CREATE INDEX idx_pedidos_estado ON pedidos(estado);
CREATE INDEX idx_convocatorias_exportador ON convocatorias_exportacion(exportador_id);
CREATE INDEX idx_convocatorias_estado ON convocatorias_exportacion(estado);
CREATE INDEX idx_aportes_convocatoria ON aportes_convocatoria(convocatoria_id);
CREATE INDEX idx_aportes_lote ON aportes_convocatoria(lote_id);
CREATE INDEX idx_mensajes_remitente ON mensajes(remitente_id);
CREATE INDEX idx_mensajes_destinatario ON mensajes(destinatario_id);
CREATE INDEX idx_calificaciones_receptor ON calificaciones(receptor_id);

-- ============================================
-- SEED DATA (Common Products)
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
