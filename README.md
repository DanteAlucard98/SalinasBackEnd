# Backend Sensors (Express + Socket.IO)

## Requisitos
- Node.js 18+ recomendado (Express 5 requiere Node 18+). Si tienes una versión más antigua, considera usar nvm o instala Node LTS reciente.

## Instalación
```bash
npm install
```

## Variables de entorno
Crea un archivo `.env` en la raíz con:
```bash
PORT=3000
CORS_ORIGIN=*
```

## Scripts
```bash
npm run dev   # Inicia con nodemon
npm start     # Inicia con node
npm test      # Ejecuta tests
npm run test:watch    # Tests en modo watch
npm run test:coverage # Tests con cobertura
npm run test:ci       # Tests para CI/CD
```

## Arquitectura

El proyecto utiliza **Clean Architecture** con las siguientes capas:

```
src/
├── domain/           # Entidades y reglas de negocio
├── application/      # Casos de uso
├── infrastructure/   # Implementaciones concretas (MongoDB, etc.)
├── routes/          # Controladores HTTP
├── models/          # Modelos de Mongoose
└── tests/           # Suite de tests
```

## Endpoints

### API REST
- `GET /` - Estado del servidor
- `GET /api/readings` - Listar todas las lecturas de sensores
- `POST /api/readings` - Crear nueva lectura de sensor
- `GET /api/readings/latest` - Obtener las últimas lecturas
- `GET /api/readings/device/:deviceId` - Lecturas por dispositivo

### Ejemplo de uso:
```bash
# Crear lectura de sensor
curl -X POST http://localhost:3000/api/readings \
  -H "Content-Type: application/json" \
  -d '{"deviceId": "sensor-temp-001", "value": 25.5}'

# Obtener lecturas
curl http://localhost:3000/api/readings
```

## Socket.IO
Eventos básicos:
- Cliente emite: `ping` con un payload cualquiera
- Servidor responde: `pong` con eco y timestamp

Ejemplo cliente (browser):
```html
<script src="https://cdn.socket.io/4.7.2/socket.io.min.js"></script>
<script>
  const socket = io('http://localhost:3000', { transports: ['websocket'] });
  socket.on('connect', () => {
    console.log('connected', socket.id);
    socket.emit('ping', { hello: 'world' });
  });
  socket.on('pong', (data) => {
    console.log('pong', data);
  });
  </script>
```

## Testing

El proyecto incluye una suite completa de tests con Jest y TypeScript.

### Estructura de Tests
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

### Comandos de Testing
```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch (se re-ejecutan al cambiar archivos)
npm run test:watch

# Ejecutar tests con reporte de cobertura
npm run test:coverage

# Ejecutar tests para CI/CD (sin modo watch)
npm run test:ci
```

### Cobertura de Código
- **Modelos**: 100% ✅
- **Casos de Uso**: 100% ✅  
- **Rutas API**: 92.68% ✅
- **Repositorios**: 100% ✅
- **Cobertura Total**: 51.78%

### Tecnologías de Testing
- **Jest** - Framework de testing
- **MongoDB Memory Server** - Base de datos en memoria para tests
- **Supertest** - Testing de APIs HTTP
- **TypeScript** - Con ts-jest para compilación

### Resultados Actuales
```
Test Suites: 4 passed, 4 total
Tests:       21 passed, 21 total
Snapshots:   0 total
Time:        7.96 s
```

## Docker

El proyecto incluye configuración Docker para deployment:

```bash
# Construir imagen
docker build -t backend-sensors .

# Ejecutar contenedor
docker run -p 3000:3000 --env-file .env backend-sensors

# Usar docker-compose
docker-compose up
```

## Deployment

El proyecto está desplegado en AWS EC2 con:
- **Nginx** como reverse proxy
- **SSL** con Let's Encrypt
- **DuckDNS** para dominio dinámico
- **Docker** para containerización

**URL de producción**: `https://sensoressal.duckdns.org`

## Notas
- Si ves advertencias de `Unsupported engine` es por usar Node < 18. Actualiza Node para mejor compatibilidad.

