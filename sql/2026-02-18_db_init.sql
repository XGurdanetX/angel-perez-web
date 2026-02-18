-- Inicialización de Base de Datos para el proyecto Angel Pérez
-- Fecha: 2026-02-18

CREATE DATABASE IF NOT EXISTS angel_perez_web;
USE angel_perez_web;

-- Tabla para almacenar mensajes de contacto
CREATE TABLE IF NOT EXISTS contact_submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla para servicios ofrecidos
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100),
    icon_name VARCHAR(50) -- Nombre del icono de Lucide
);

-- Inserción de servicios iniciales basados en el CV
INSERT INTO services (title, description, price, category, icon_name) VALUES
('Configuración de Servidores', 'Especialista en servidores Web, de respaldo, de correos y aplicaciones (Windows/Linux).', 150.00, 'Infraestructura', 'Server'),
('Soporte TI Niveles 1, 2, 3', 'Resolución de problemas técnicos complejos, mantenimiento y optimización de sistemas.', 50.00, 'Soporte', 'LifeBuoy'),
('Administración AWS (EC2)', 'Gestión y optimización de instancias en Amazon Web Services.', 120.00, 'Cloud', 'Cloud'),
('Desarrollo Web Fullstack', 'Creación de aplicaciones web modernas con Next.js, Angular, PHP y bases de datos.', 200.00, 'Desarrollo', 'Code'),
('Auditoría y Seguridad de Redes', 'Diseño e implementación de proyectos de redes LAN/Fibra Óptica y políticas de seguridad.', 180.00, 'Redes', 'ShieldCheck');
