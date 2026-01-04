-- 1. Crear la base de datos (si no existe)
CREATE DATABASE mineria_db;
USE mineria_db;

-- Tabla: roles
CREATE TABLE roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20) NOT NULL UNIQUE
);

-- Tabla: users
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(120) NOT NULL,
    created_at DATETIME(6),
    updated_at DATETIME(6)
);

-- Tabla Intermedia: user_roles
CREATE TABLE user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    CONSTRAINT fk_user_roles_user FOREIGN KEY (user_id) REFERENCES users(id),
    CONSTRAINT fk_user_roles_role FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- Tabla: equipos
CREATE TABLE IF NOT EXISTS equipos (
    equipo_id VARCHAR(20) NOT NULL PRIMARY KEY,
    modelo VARCHAR(50)
);

-- Tabla: operadores
CREATE TABLE IF NOT EXISTS operadores (
    operador_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(100)
);

-- Tabla: produccions
CREATE TABLE IF NOT EXISTS produccions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    fecha DATE,
    turno VARCHAR(255),
    zona VARCHAR(20),
    toneladas_extraidas DOUBLE,
    horas_operativas DOUBLE,
    consumo_combustible DOUBLE,
    incidentes INT,
    ley_mineral DOUBLE,
    
    created_at DATETIME(6),
    updated_at DATETIME(6),
    
    -- Claves Foráneas
    equipo_id VARCHAR(20),
    operador_id BIGINT,
    
    CONSTRAINT fk_produccion_equipo FOREIGN KEY (equipo_id) REFERENCES equipos(equipo_id),
    CONSTRAINT fk_produccion_operador FOREIGN KEY (operador_id) REFERENCES operadores(operador_id)
);

-- Para poblar la base de datos se esta usando un script con python, este archivo se encontrara en la carpeta de \scripts con el nombre de 'migracion_db.py'
