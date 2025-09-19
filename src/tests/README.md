# Tests del Backend Sensors

Este directorio contiene todos los tests unitarios e integración para el backend de sensores.

## Estructura de Tests

```
src/tests/
├── setup.ts                    # Configuración global de tests
├── models/
│   └── SensorReading.test.ts   # Tests del modelo SensorReading
├── routes/
│   └── readings.test.ts        # Tests de las rutas de la API
└── usecases/
    ├── CreateReading.test.ts   # Tests del caso de uso CreateReading
    └── ListReadings.test.ts    # Tests del caso de uso ListReadings
```

## Comandos de Testing

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Ejecutar tests con cobertura
npm run test:coverage

# Ejecutar tests para CI/CD
npm run test:ci
```

## Cobertura de Código

Los tests actuales cubren:
- ✅ **Modelos**: 100% de cobertura
- ✅ **Casos de Uso**: 100% de cobertura  
- ✅ **Rutas API**: 92.68% de cobertura
- ✅ **Repositorios**: 100% de cobertura

**Cobertura Total**: 51.78%

## Configuración

Los tests utilizan:
- **Jest** como framework de testing
- **MongoDB Memory Server** para base de datos en memoria
- **Supertest** para testing de APIs HTTP
- **TypeScript** con ts-jest

## Base de Datos de Testing

Cada test utiliza una base de datos MongoDB en memoria que se crea y destruye automáticamente, garantizando:
- Aislamiento entre tests
- No dependencia de base de datos externa
- Ejecución rápida y confiable

## Resultados de Tests

```
Test Suites: 4 passed, 4 total
Tests:       21 passed, 21 total
Snapshots:   0 total
Time:        7.96 s
```