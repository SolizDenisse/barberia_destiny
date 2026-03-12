# Puro$tyle - Sistema de Gestión de Barbería

## 🔐 Credenciales de Acceso

Todos los usuarios utilizan la misma contraseña: **password123**

### Gerente
- **Email:** gerente@purostyle.bo
- **Contraseña:** password123
- **Permisos:** Acceso completo al sistema, reportes, estadísticas y modo previsualización

### Administradora
- **Email:** admin@purostyle.bo
- **Contraseña:** password123
- **Permisos:** Gestión de reservas, confirmación de citas y registro de ventas de productos

### Barberos
- **Diego Vargas:** diego@purostyle.bo
- **Luis Fernández:** luis@purostyle.bo
- **Javier Morales:** javier@purostyle.bo
- **Ricardo Flores:** ricardo@purostyle.bo
- **Contraseña:** password123 (para todos)
- **Permisos:** Ver su agenda personal, marcar citas como completadas y gestionar disponibilidad

### Clientes
- **Juan Pérez:** juan.perez@email.com
- **Miguel García:** miguel.garcia@email.com
- **Andrés López:** andres.lopez@email.com
- **Pablo Martínez:** pablo.martinez@email.com
- **Contraseña:** password123 (para todos)
- **Permisos:** Crear reservas, ver historial y gestionar perfil

---

## 📋 Características del Sistema

### 🌐 Página Pública
- Información de la barbería y ubicación
- Galería de trabajos
- Catálogo de servicios con precios
- Promociones vigentes
- Equipo de barberos
- Tienda de productos capilares

### 👤 Panel de Cliente
- Crear nuevas reservas (elegir barbero, servicio, fecha y hora)
- Ver próximas citas
- Historial de servicios realizados
- Cancelar reservas
- Dashboard con estadísticas personales

### ✂️ Panel de Barbero
- Ver agenda diaria con citas programadas
- Marcar servicios como completados
- Historial de trabajos realizados
- Estadísticas de desempeño personal
- Resumen de ingresos generados

### 🏢 Panel de Administradora
- Ver todas las reservas del sistema
- Confirmar o cancelar citas pendientes
- Registrar ventas de productos
- Vista de reservas del día
- Gestión operativa completa

### 📊 Panel de Gerente
- Dashboard con KPIs principales
- Reportes de ingresos (servicios + productos)
- Análisis de rendimiento por barbero
- Servicios más solicitados
- Productos más vendidos
- Demanda por horario
- Gestión de usuarios del sistema
- **Modo Previsualización:** Ver la interfaz como otros roles

---

## 🎯 Funcionalidades Destacadas

### Control de Acceso por Roles
Cada usuario ve únicamente la información y funcionalidades que le corresponden según su rol.

### Simulación de Base de Datos
- Datos de seguridad (usuarios, contraseñas hasheadas) en `/src/data/security.ts`
- Datos del negocio (servicios, productos, barberos) en `/src/data/business.ts`
- Reservas del 5 marzo - 5 abril 2026 en `/src/data/bookings.ts`
- Ventas de productos en `/src/data/sales.ts`

### Seguridad Conceptual
- Las contraseñas se almacenan como hashes bcrypt simulados
- Separación de datos sensibles y operativos
- Validación de permisos en cada vista

### Modo Previsualización (Gerente)
El gerente puede activar el modo previsualización para ver la interfaz como si fuera:
- Cliente
- Barbero
- Administradora

Esto permite verificar que los permisos y accesos funcionen correctamente.

---

## 🌍 Configuración Regional

- **Ubicación:** Cochabamba, Bolivia
- **Moneda:** Bolivianos (Bs)
- **Formato de Fecha:** DD/MM/AAAA
- **Formato de Hora:** 24 horas
- **Horario de Atención:** Lunes a Sábado, 09:00 - 20:00
- **Idioma:** Español (Bolivia)

---

## 📱 Diseño Responsive

La plataforma está optimizada para:
- 💻 Computadoras de escritorio
- 📱 Tablets
- 📱 Dispositivos móviles

---

## 🎨 Paleta de Colores

- **Negro:** #000000 (Principal)
- **Blanco:** #FFFFFF (Fondo)
- **Cyan/Azul Celeste:** #06b6d4 (Acentos y destacados)
- **Grises:** Tonos para textos secundarios y fondos

---

## 🚀 Cómo Usar el Sistema

1. **Acceder:** Visita la página principal
2. **Iniciar Sesión:** Usa cualquiera de las credenciales anteriores
3. **Explorar:** Navega por las funcionalidades según tu rol
4. **Probar Modo Previsualización:** (Solo Gerente) Activa la vista de otros roles

---

## 📝 Notas Técnicas

### Datos Simulados
El sistema incluye un mes completo de actividad simulada (5 marzo - 5 abril 2026):
- 40 reservas con diferentes estados
- 25 ventas de productos
- 4 barberos con horarios y especialidades diferentes
- 8 clientes con historial de servicios

### Validaciones Implementadas
- No permite reservas duplicadas en el mismo horario
- Verifica disponibilidad de barberos
- Valida formato de datos en formularios
- Control de acceso por rol en cada página

---

## 💡 Recomendaciones

Para la mejor experiencia de demostración:

1. **Como Gerente:** Explora los reportes y activa el modo previsualización
2. **Como Administradora:** Confirma las reservas pendientes y registra ventas
3. **Como Barbero:** Revisa tu agenda y marca servicios completados
4. **Como Cliente:** Crea una nueva reserva y explora tu historial

---

**Fecha de la Demo:** 9 de marzo de 2026
**Versión:** 1.0.0
**Desarrollado para:** Puro$tyle Barbería - Cochabamba, Bolivia
