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
```

## Endpoints
- GET `/` -> `{ status: 'ok', message: 'Backend Sensors API with Socket.IO' }`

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

## Notas
- Si ves advertencias de `Unsupported engine` es por usar Node < 18. Actualiza Node para mejor compatibilidad.

