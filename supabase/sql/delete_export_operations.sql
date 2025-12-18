-- ============================================================================
-- ELIMINAR REGISTROS CON OPERATION = 'EXPORT' DE DESTINATION_CHARGES
-- ============================================================================
-- INSTRUCCIONES DE USO:
-- 1. Ejecuta cada consulta paso a paso en el SQL Editor de Supabase
-- 2. NO ejecutes todas las consultas de una vez
-- 3. Revisa los resultados de cada paso antes de continuar

-- ============================================================================
-- PASO 1: VERIFICAR CUÁNTOS REGISTROS SE VAN A ELIMINAR
-- ============================================================================
-- Ejecuta esta consulta primero para saber cuántos registros serán eliminados
SELECT COUNT(*) as total_registros_con_export,
       COUNT(DISTINCT client_country) as paises_afectados,
       COUNT(DISTINCT port_name) as puertos_afectados
FROM destination_charges 
WHERE UPPER(TRIM(operation)) = 'EXPORT';

-- ============================================================================
-- PASO 2: VER EJEMPLOS DE REGISTROS QUE SE VAN A ELIMINAR
-- ============================================================================
-- Esta consulta te muestra algunos ejemplos de los registros que se eliminarán
SELECT id, item, port_name, client_country, operation, agent_name, currency, rate
FROM destination_charges 
WHERE UPPER(TRIM(operation)) = 'EXPORT'
ORDER BY client_country, port_name
LIMIT 20;

-- ============================================================================
-- PASO 3: VER DISTRIBUCIÓN POR PAÍSES
-- ============================================================================
-- Ver cuántos registros de "export" hay por país
SELECT client_country, 
       COUNT(*) as registros_export_en_pais
FROM destination_charges 
WHERE UPPER(TRIM(operation)) = 'EXPORT'
GROUP BY client_country
ORDER BY registros_export_en_pais DESC;

-- ============================================================================
-- PASO 4: CREAR BACKUP (OPCIONAL PERO RECOMENDADO)
-- ============================================================================
-- Crear una tabla temporal con los registros que se van a eliminar
-- por si necesitas recuperarlos después
CREATE TABLE destination_charges_export_backup AS
SELECT * FROM destination_charges 
WHERE UPPER(TRIM(operation)) = 'EXPORT';

-- Verificar que el backup se creó correctamente
SELECT COUNT(*) as registros_en_backup FROM destination_charges_export_backup;

-- ============================================================================
-- PASO 5: ELIMINACIÓN DEFINITIVA
-- ============================================================================
-- ⚠️ ADVERTENCIA: Esta operación es IRREVERSIBLE ⚠️
-- Asegúrate de haber ejecutado y revisado todos los pasos anteriores
-- Solo ejecuta esta consulta cuando estés 100% seguro

DELETE FROM destination_charges 
WHERE UPPER(TRIM(operation)) = 'EXPORT';

-- ============================================================================
-- PASO 6: VERIFICACIÓN POST-ELIMINACIÓN
-- ============================================================================
-- Verificar que se eliminaron todos los registros con operation = 'export'
SELECT COUNT(*) as registros_export_restantes
FROM destination_charges 
WHERE UPPER(TRIM(operation)) = 'EXPORT';

-- Ver el total de registros que quedan en la tabla
SELECT COUNT(*) as total_registros_restantes
FROM destination_charges;

-- ============================================================================
-- PASO 7: LIMPIAR BACKUP (OPCIONAL)
-- ============================================================================
-- Si todo salió bien y no necesitas el backup, puedes eliminarlo
-- DROP TABLE destination_charges_export_backup;

-- ============================================================================
-- RESUMEN DE OPERACIONES REALIZADAS
-- ============================================================================
-- Ejecuta esta consulta para ver un resumen de las operaciones que quedan
SELECT operation, COUNT(*) as cantidad
FROM destination_charges 
WHERE operation IS NOT NULL AND operation != ''
GROUP BY operation
ORDER BY cantidad DESC;
