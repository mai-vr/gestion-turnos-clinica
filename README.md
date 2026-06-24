# Gestión de Turnos Médicos

Proyecto de consola en Node.js para la gestión de pacientes, inicio de sesión y reserva de turnos médicos.

## Requisitos

- Node.js instalado (recomendado v18 o superior)
- npm disponible en la terminal

## Instalación

1. Abrir una terminal en la carpeta del proyecto:
   ```bash
   cd "c:/Users/SPECTRE/AppData/Documents/Maite TUP 2do año/metodologia de sistemas/gestion_turnos_medicos"
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```

## Ejecutar el proyecto

La aplicación está diseñada para ejecutarse desde la línea de comandos usando `npm run dev` y un comando válido.

### Comandos disponibles

- `login` - Iniciar sesión de paciente.
- `register` - Registrar un nuevo paciente.
- `book` - Reservar un turno médico.

### Sintaxis general

```bash
npm run dev -- <operacion> <parametros...>
```

### Ejemplos

- Iniciar sesión:
  ```bash
  npm run dev -- login brad.darin@gmail.com 31876543
  ```

- Registrar paciente:
  ```bash
  npm run dev -- register Juan Perez maria@gmail.com 47179344 OSDE 555-1234
  ```

- Reservar turno:
  ```bash
  npm run dev -- book Andres 2026-06-26T09:00:00
  ```

> Nota: El email debe terminar en `@gmail.com` y el nombre del médico debe tener al menos tres letras.

## Probar el proyecto

Las pruebas usan Jest y ya están configuradas en el script `test` de `package.json`.

Ejecutar todos los tests:

```bash
npm test
```

Ejecutar cada test por separado:
```bash
npm test -- test/login.test.js
```
```bash
npm test -- test/register.test.js
```
```bash
npm test -- test/bookApointment.test.js
```

## Estructura del proyecto

- `index.js` - Entrada principal que recibe comandos y parámetros.
- `controllers/` - Lógica de negocio para login, registro y reservas.
- `services/` - Datos de pacientes, doctores y turnos.
- `helpers/` - Validaciones compartidas.
- `test/` - Pruebas unitarias con Jest.

## Detalles importantes

- El comando `npm test` ejecuta Jest con `--experimental-vm-modules`, tal como se define en `package.json`.
- Después de procesar el comando principal la aplicación se cierra automáticamente tras 1.5 segundos.
- Si un dato queda incompleto o inválido, la aplicación muestra un mensaje de error por consola.
