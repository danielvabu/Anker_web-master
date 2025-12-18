-- Crear tabla origin_charges
CREATE TABLE IF NOT EXISTS origin_charges (
    id BIGSERIAL PRIMARY KEY,
    item TEXT,
    currency TEXT DEFAULT 'USD',
    rate TEXT,
    unit TEXT,
    min TEXT,
    agent_name TEXT,
    contact TEXT,
    email TEXT,
    phone TEXT,
    country TEXT,
    port TEXT,
    client_country TEXT,
    modality TEXT,
    operation TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_origin_charges_country ON origin_charges(country);
CREATE INDEX IF NOT EXISTS idx_origin_charges_port ON origin_charges(port);
CREATE INDEX IF NOT EXISTS idx_origin_charges_modality ON origin_charges(modality);
CREATE INDEX IF NOT EXISTS idx_origin_charges_operation ON origin_charges(operation);

-- Habilitar RLS (Row Level Security)
ALTER TABLE origin_charges ENABLE ROW LEVEL SECURITY;

-- Crear política para permitir lectura a todos los usuarios autenticados
CREATE POLICY "Allow read access to origin_charges" ON origin_charges
    FOR SELECT USING (true);

-- Comentarios para documentar la tabla
COMMENT ON TABLE origin_charges IS 'Tabla para almacenar los cargos de origen por país y puerto';
COMMENT ON COLUMN origin_charges.item IS 'Tipo de cargo (ej: UNSTUFFING, DOC, etc.)';
COMMENT ON COLUMN origin_charges.currency IS 'Moneda del cargo';
COMMENT ON COLUMN origin_charges.rate IS 'Tarifa del cargo';
COMMENT ON COLUMN origin_charges.unit IS 'Unidad de medida (ej: W/M, BL, etc.)';
COMMENT ON COLUMN origin_charges.min IS 'Mínimo del cargo';
COMMENT ON COLUMN origin_charges.agent_name IS 'Nombre del agente';
COMMENT ON COLUMN origin_charges.contact IS 'Nombre del contacto';
COMMENT ON COLUMN origin_charges.email IS 'Email del contacto';
COMMENT ON COLUMN origin_charges.phone IS 'Teléfono del contacto';
COMMENT ON COLUMN origin_charges.country IS 'País de origen';
COMMENT ON COLUMN origin_charges.port IS 'Puerto de origen';
COMMENT ON COLUMN origin_charges.client_country IS 'País del cliente';
COMMENT ON COLUMN origin_charges.modality IS 'Modalidad (LCL, FCL, etc.)';
COMMENT ON COLUMN origin_charges.operation IS 'Tipo de operación (IMPORTACION, EXPORTACION)';

-- Insertar datos de ejemplo basados en el ejemplo proporcionado
INSERT INTO origin_charges (
    item, currency, rate, unit, min, agent_name, contact, email, phone, 
    country, port, client_country, modality, operation
) VALUES 
    ('UNSTUFFING', 'USD', '33', 'W/M', '135', 'ANKER LOGISTICA Y CARGA SAS', 'KAREN ROSERO', 'pricing3@ankerlogistica.com', '(+57) 3156849242', 'COLOMBIA', 'CARTAGENA', 'COLOMBIA', 'LCL', 'IMPORTACION')
ON CONFLICT DO NOTHING;
