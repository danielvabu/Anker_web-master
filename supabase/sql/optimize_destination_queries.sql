-- Función SQL para obtener países únicos de manera eficiente
-- Ejecutar esto en el SQL Editor de Supabase para optimizar las consultas

-- Crear función para obtener países únicos (versión mejorada)
CREATE OR REPLACE FUNCTION get_unique_client_countries()
RETURNS TABLE(client_country text)
LANGUAGE sql
STABLE
AS $$
  SELECT DISTINCT TRIM(destination_charges.client_country) as client_country
  FROM destination_charges 
  WHERE destination_charges.client_country IS NOT NULL 
    AND TRIM(destination_charges.client_country) != ''
  ORDER BY TRIM(destination_charges.client_country);
$$;

-- Dar permisos para usar la función
GRANT EXECUTE ON FUNCTION get_unique_client_countries() TO anon;
GRANT EXECUTE ON FUNCTION get_unique_client_countries() TO authenticated;

-- Función alternativa para contar registros por país (para debugging)
CREATE OR REPLACE FUNCTION get_countries_with_counts()
RETURNS TABLE(client_country text, record_count bigint)
LANGUAGE sql
STABLE
AS $$
  SELECT TRIM(destination_charges.client_country) as client_country,
         COUNT(*) as record_count
  FROM destination_charges 
  WHERE destination_charges.client_country IS NOT NULL 
    AND TRIM(destination_charges.client_country) != ''
  GROUP BY TRIM(destination_charges.client_country)
  ORDER BY TRIM(destination_charges.client_country);
$$;

-- Dar permisos para la función de conteo
GRANT EXECUTE ON FUNCTION get_countries_with_counts() TO anon;
GRANT EXECUTE ON FUNCTION get_countries_with_counts() TO authenticated;

-- ============================================================================
-- VERIFICAR PAÍSES DISPONIBLES ANTES DE ELIMINAR REGISTROS EXPORT
-- ============================================================================

-- Ver todos los países únicos que existen actualmente
SELECT DISTINCT TRIM(client_country) as pais, COUNT(*) as cantidad_registros
FROM destination_charges 
WHERE client_country IS NOT NULL 
  AND TRIM(client_country) != ''
GROUP BY TRIM(client_country)
ORDER BY TRIM(client_country);

-- ============================================================================
-- ELIMINAR REGISTROS CON OPERATION = 'EXPORT'
-- ============================================================================

-- PASO 1: Verificar cuántos registros se van a eliminar (EJECUTAR PRIMERO)
SELECT COUNT(*) as registros_a_eliminar
FROM destination_charges 
WHERE UPPER(TRIM(operation)) = 'EXPORT';

-- PASO 2: Ver algunos ejemplos de los registros que se van a eliminar (OPCIONAL)
SELECT id, item, port_name, client_country, operation, agent_name
FROM destination_charges 
WHERE UPPER(TRIM(operation)) = 'EXPORT'
LIMIT 10;

-- PASO 3: ELIMINAR TODOS LOS REGISTROS CON OPERATION = 'EXPORT'
-- ⚠️ ADVERTENCIA: Esta operación es IRREVERSIBLE
-- Asegúrate de haber ejecutado los pasos 1 y 2 antes de ejecutar esto
DELETE FROM destination_charges 
WHERE UPPER(TRIM(operation)) = 'EXPORT';

-- PASO 4: Verificar que se eliminaron correctamente
SELECT COUNT(*) as registros_restantes_con_export
FROM destination_charges 
WHERE UPPER(TRIM(operation)) = 'EXPORT';

-- PASO 5: Verificar países después de la eliminación
SELECT DISTINCT TRIM(client_country) as pais, COUNT(*) as cantidad_registros
FROM destination_charges 
WHERE client_country IS NOT NULL 
  AND TRIM(client_country) != ''
GROUP BY TRIM(client_country)
ORDER BY TRIM(client_country);
