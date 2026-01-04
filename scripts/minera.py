import pandas as pd

df = pd.read_csv('data\produccion_minera.csv')

# print("Primeras filas del dataset:")
# print(df.head())

# print("\nInformación del dataset:")
# print(df.info())

# Contar valores nulos por columna
print("\nConteo de valores nulos:")
print(df.isnull().sum())
print(f"\n{'='*40}\n")

# 1. Limpieza de datos
# Convertir fecha a datetime
df['fecha'] = pd.to_datetime(df['fecha'])

# Manejo de valores nulos: Imputar con la mediana
df['toneladas_extraidas'] = df['toneladas_extraidas'].fillna(df['toneladas_extraidas'].median())
df['consumo_combustible'] = df['consumo_combustible'].fillna(df['consumo_combustible'].median())

# Verificar que ya no hay nulos
print("Nulos post-limpieza:", df.isnull().sum().sum())

# 2. Calcular métricas clave
# Productividad = Toneladas x hora operativa
productividad = df['productividad_horaria'] = df['toneladas_extraidas'] / df['horas_operativas']

# Eficiencia de combustible = Toneladas x litro de combustible
eficiencia_combustible = df['eficiencia_combustible'] = df['toneladas_extraidas'] / df['consumo_combustible']

# Promedio de incidentes global
promedio_incidentes = df['incidentes'].mean()

# 3. Identificar Top Performers
# Equipo más productivo (promedio de productividad horaria)
equipo_mas_productivo = df.groupby('equipo_id')['productividad_horaria'].mean().idxmax()
val_equipo_prod = df.groupby('equipo_id')['productividad_horaria'].mean().max()

# Operador con mejor rendimiento (usando productividad horaria promedio)
operador_mejor_rendimiento = df.groupby('operador')['productividad_horaria'].mean().idxmax()
val_operador_rend = df.groupby('operador')['productividad_horaria'].mean().max()

# 4. Estadísticas descriptivas por zona y turno
stats_zona = df.groupby('zona')['toneladas_extraidas'].describe()
stats_turno = df.groupby('turno')['toneladas_extraidas'].describe()

# 5. Detectar anomalías en producción (Método IQR)
Q1 = df['toneladas_extraidas'].quantile(0.25)
Q3 = df['toneladas_extraidas'].quantile(0.75)
IQR = Q3 - Q1
limite_inferior = Q1 - 1.5 * IQR
limite_superior = Q3 + 1.5 * IQR

anomalias = df[(df['toneladas_extraidas'] < limite_inferior) | (df['toneladas_extraidas'] > limite_superior)]

# Resultados para mostrar
print(f"\nProductividad promedio (Ton/Hora): {productividad.mean():.2f}")
print(f"Eficiencia de combustible promedio (Ton/Litro): {eficiencia_combustible.mean():.4f}")
print(f"Promedio de incidentes global: {promedio_incidentes:.4f}")
print(f"\n{'='*40}\n")
print(f"Equipo más productivo: {equipo_mas_productivo} ({val_equipo_prod:.2f} Ton/Hora)")
print(f"Operador con mejor rendimiento: {operador_mejor_rendimiento} ({val_operador_rend:.2f} Ton/Hora)")
print(f"\n{'='*40}\n")
print("\nEstadísticas por Zona (Toneladas):")
print(stats_zona[['count', 'mean', 'std', 'min', 'max']])
print("\nEstadísticas por Turno (Toneladas):")
print(stats_turno[['count', 'mean', 'std', 'min', 'max']])
print(f"\n{'='*40}\n")
print(f"\nNúmero de anomalías detectadas: {len(anomalias)}")
print("Primeras 5 anomalías:")
print(anomalias[['fecha', 'equipo_id', 'toneladas_extraidas']].head())
print(f"\n{'='*40}\n")
print("\nConteo de valores nulos:")
print(df.isnull().sum())

# Guardar el dataset
df.to_csv('data\produccion_minera_limpio.csv', index=False)