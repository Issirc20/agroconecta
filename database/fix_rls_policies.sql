-- ============================================
-- FIX: Crear Trigger para Auto-Crear Perfiles
-- ============================================
-- Este trigger crea automáticamente un perfil cuando
-- se registra un nuevo usuario en Supabase Auth

-- Primero, eliminar el trigger si existe
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- Crear función que maneja la creación del perfil
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Insertar perfil básico para el nuevo usuario
  -- Los datos adicionales se actualizarán después desde la app
  INSERT INTO public.profiles (id, nombre, apellido, tipo_usuario, ubicacion_region)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nombre', 'Usuario'),
    COALESCE(NEW.raw_user_meta_data->>'apellido', 'Nuevo'),
    COALESCE(NEW.raw_user_meta_data->>'tipo_usuario', 'productor'),
    COALESCE(NEW.raw_user_meta_data->>'ubicacion_region', 'Lima')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Crear trigger que se ejecuta cuando se crea un usuario
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
