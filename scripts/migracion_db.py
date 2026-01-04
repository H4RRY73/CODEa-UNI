import pandas as pd
from sqlalchemy import create_engine
from datetime import datetime


db_connection_str = 'mysql+mysqlconnector://root:610370@34.9.239.100/mineria_db'
db_connection = create_engine(db_connection_str)

df = pd.read_csv('data/produccion_minera_limpio.csv')

# Fecha actual para los campos de auditoría
now = datetime.now()

print("Iniciando migración corregida...")

try:
    # 1. Equipos
    print("Migrando Equipos...")
    equipos_df = df[['equipo_id']].drop_duplicates().reset_index(drop=True)
    equipos_df['modelo'] = 'Modelo Estándar'
    
    equipos_df.to_sql('equipos', db_connection, if_exists='append', index=False)
    print(f"-> Insertados {len(equipos_df)} equipos.")

    # 2. Operadores
    print("Migrando Operadores...")
    operadores_df = df[['operador']].drop_duplicates().rename(columns={'operador': 'nombre_completo'}).reset_index(drop=True)
    
    operadores_df.to_sql('operadores', db_connection, if_exists='append', index=False)
    print(f"-> Insertados {len(operadores_df)} operadores.")

    # 3. Producción
    print("Migrando Producción...")
    
    operadores_db = pd.read_sql("SELECT operador_id, nombre_completo FROM operadores", db_connection)
    df_merged = df.merge(operadores_db, left_on='operador', right_on='nombre_completo', how='left')
    
    produccion_final = df_merged[[
        'fecha', 'turno', 'zona', 'toneladas_extraidas', 
        'horas_operativas', 'consumo_combustible', 'incidentes', 
        'ley_mineral', 'equipo_id', 'operador_id'
    ]].copy()
    
    produccion_final['created_at'] = now
    produccion_final['updated_at'] = now

    produccion_final.to_sql('produccions', db_connection, if_exists='append', index=False)
    
    print(f"-> Insertados {len(produccion_final)} registros de producción.")
    print("\n¡MIGRACIÓN COMPLETADA CON ÉXITO!")

except Exception as e:
    print(f"\nError: {e}")