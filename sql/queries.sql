USE mineria_db;

-- Top 5 operadores
 SELECT o.nombre_completo, SUM(p.toneladas_extraidas) as total_toneladas
FROM Produccion p
JOIN Operadores o ON p.operador_id = o.operador_id
GROUP BY o.nombre_completo
ORDER BY total_toneladas DESC LIMIT 5;

-- Producción total por mes y zona
SELECT 
    DATE_FORMAT(fecha, '%Y-%m') as mes,
    zona, 
    SUM(toneladas_extraidas) as total_produccion
FROM Produccion
GROUP BY mes, zona
ORDER BY mes, zona;

-- Equipos sobre el promedio
SELECT equipo_id, AVG(consumo_combustible) as consumo_promedio
FROM Produccion
GROUP BY equipo_id
HAVING consumo_promedio > (SELECT AVG(consumo_combustible) FROM Produccion);

-- Correlación entre horas operativas e incidentes
SELECT 
    incidentes,
    COUNT(*) as cantidad_registros,
    ROUND(AVG(horas_operativas), 2) as promedio_horas_operativas,
    ROUND(MIN(horas_operativas), 2) as min_horas,
    ROUND(MAX(horas_operativas), 2) as max_horas
FROM Produccion
GROUP BY incidentes
ORDER BY incidentes ASC;

-- Ranking de zonas por ley de mineral promedio
SELECT 
    RANK() OVER (ORDER BY AVG(ley_mineral) DESC) as ranking,
    zona, 
    ROUND(AVG(ley_mineral), 2) as ley_promedio_mineral
FROM Produccion
GROUP BY zona
ORDER BY ley_promedio_mineral DESC;