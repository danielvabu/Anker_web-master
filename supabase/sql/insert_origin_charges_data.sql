-- Insertar más datos de ejemplo para origin charges
INSERT INTO origin_charges (
    item, currency, rate, unit, min, agent_name, contact, email, phone, 
    country, port, client_country, modality, operation
) VALUES 
    -- Colombia - Cartagena
    ('DOC FEE', 'USD', '75', 'BL', '75', 'ANKER LOGISTICA Y CARGA SAS', 'KAREN ROSERO', 'pricing3@ankerlogistica.com', '(+57) 3156849242', 'COLOMBIA', 'CARTAGENA', 'COLOMBIA', 'LCL', 'EXPORTACION'),
    ('HANDLING', 'USD', '125', 'BL', '125', 'ANKER LOGISTICA Y CARGA SAS', 'KAREN ROSERO', 'pricing3@ankerlogistica.com', '(+57) 3156849242', 'COLOMBIA', 'CARTAGENA', 'COLOMBIA', 'LCL', 'EXPORTACION'),
    ('CUSTOMS CLEARANCE', 'USD', '85', 'BL', '85', 'ANKER LOGISTICA Y CARGA SAS', 'KAREN ROSERO', 'pricing3@ankerlogistica.com', '(+57) 3156849242', 'COLOMBIA', 'CARTAGENA', 'COLOMBIA', 'LCL', 'EXPORTACION'),
    
    -- Colombia - Buenaventura
    ('THC', 'USD', '45', 'W/M', '90', 'ANKER LOGISTICA Y CARGA SAS', 'MARIA GARCIA', 'buenaventura@ankerlogistica.com', '(+57) 3165432198', 'COLOMBIA', 'BUENAVENTURA', 'COLOMBIA', 'LCL', 'EXPORTACION'),
    ('DOC FEE', 'USD', '80', 'BL', '80', 'ANKER LOGISTICA Y CARGA SAS', 'MARIA GARCIA', 'buenaventura@ankerlogistica.com', '(+57) 3165432198', 'COLOMBIA', 'BUENAVENTURA', 'COLOMBIA', 'LCL', 'EXPORTACION'),
    ('GATE FEE', 'USD', '35', 'BL', '35', 'ANKER LOGISTICA Y CARGA SAS', 'MARIA GARCIA', 'buenaventura@ankerlogistica.com', '(+57) 3165432198', 'COLOMBIA', 'BUENAVENTURA', 'COLOMBIA', 'LCL', 'EXPORTACION'),
    
    -- Hong Kong charges (para usar con los datos que ya agregamos en LCL)
    ('THC/CFS', 'USD', '27', 'W/M', '27', 'HONG KONG LOGISTICS CO', 'DAVID CHAN', 'hk.export@logistics.com.hk', '+852 2345 6789', 'HONG KONG', 'HONG KONG', 'PANAMA', 'LCL', 'EXPORTACION'),
    ('DOC', 'USD', '50', 'BL', '50', 'HONG KONG LOGISTICS CO', 'DAVID CHAN', 'hk.export@logistics.com.hk', '+852 2345 6789', 'HONG KONG', 'HONG KONG', 'PANAMA', 'LCL', 'EXPORTACION'),
    ('CUSTOMS CLEARANCE FEE', 'USD', '54', 'BL', '54', 'HONG KONG LOGISTICS CO', 'DAVID CHAN', 'hk.export@logistics.com.hk', '+852 2345 6789', 'HONG KONG', 'HONG KONG', 'PANAMA', 'LCL', 'EXPORTACION'),
    ('VGM', 'USD', '15', 'BL', '15', 'HONG KONG LOGISTICS CO', 'DAVID CHAN', 'hk.export@logistics.com.hk', '+852 2345 6789', 'HONG KONG', 'HONG KONG', 'PANAMA', 'LCL', 'EXPORTACION'),
    ('EIS', 'USD', '15', 'BL', '15', 'HONG KONG LOGISTICS CO', 'DAVID CHAN', 'hk.export@logistics.com.hk', '+852 2345 6789', 'HONG KONG', 'HONG KONG', 'PANAMA', 'LCL', 'EXPORTACION'),
    ('HANDLING', 'USD', '20', 'BL', '20', 'HONG KONG LOGISTICS CO', 'DAVID CHAN', 'hk.export@logistics.com.hk', '+852 2345 6789', 'HONG KONG', 'HONG KONG', 'PANAMA', 'LCL', 'EXPORTACION'),
    
    -- Hong Kong para Costa Rica
    ('THC/CFS', 'USD', '27', 'W/M', '27', 'HONG KONG LOGISTICS CO', 'DAVID CHAN', 'hk.export@logistics.com.hk', '+852 2345 6789', 'HONG KONG', 'HONG KONG', 'COSTA RICA', 'LCL', 'EXPORTACION'),
    ('DOC', 'USD', '50', 'BL', '50', 'HONG KONG LOGISTICS CO', 'DAVID CHAN', 'hk.export@logistics.com.hk', '+852 2345 6789', 'HONG KONG', 'HONG KONG', 'COSTA RICA', 'LCL', 'EXPORTACION'),
    ('CUSTOMS CLEARANCE FEE', 'USD', '54', 'BL', '54', 'HONG KONG LOGISTICS CO', 'DAVID CHAN', 'hk.export@logistics.com.hk', '+852 2345 6789', 'HONG KONG', 'HONG KONG', 'COSTA RICA', 'LCL', 'EXPORTACION'),
    ('VGM', 'USD', '15', 'BL', '15', 'HONG KONG LOGISTICS CO', 'DAVID CHAN', 'hk.export@logistics.com.hk', '+852 2345 6789', 'HONG KONG', 'HONG KONG', 'COSTA RICA', 'LCL', 'EXPORTACION'),
    
    -- Shenzhen charges
    ('DOC', 'USD', '83', 'BL', '83', 'SHENZHEN FREIGHT SERVICES', 'LILY WANG', 'export@szfreight.cn', '+86 755 1234 5678', 'CHINA', 'SHENZHEN', 'COLOMBIA', 'LCL', 'EXPORTACION'),
    ('CFS', 'USD', '13', 'CBM', '13', 'SHENZHEN FREIGHT SERVICES', 'LILY WANG', 'export@szfreight.cn', '+86 755 1234 5678', 'CHINA', 'SHENZHEN', 'COLOMBIA', 'LCL', 'EXPORTACION'),
    ('CUSTOMS FEE', 'USD', '54', 'BL', '54', 'SHENZHEN FREIGHT SERVICES', 'LILY WANG', 'export@szfreight.cn', '+86 755 1234 5678', 'CHINA', 'SHENZHEN', 'COLOMBIA', 'LCL', 'EXPORTACION'),
    ('HANDLING', 'USD', '58', 'BL', '58', 'SHENZHEN FREIGHT SERVICES', 'LILY WANG', 'export@szfreight.cn', '+86 755 1234 5678', 'CHINA', 'SHENZHEN', 'COLOMBIA', 'LCL', 'EXPORTACION'),
    ('VGM', 'USD', '15', 'BL', '15', 'SHENZHEN FREIGHT SERVICES', 'LILY WANG', 'export@szfreight.cn', '+86 755 1234 5678', 'CHINA', 'SHENZHEN', 'COLOMBIA', 'LCL', 'EXPORTACION')
ON CONFLICT DO NOTHING;
