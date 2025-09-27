# Credenciales de Desarrollo - MILLARSTIC Portal

## 🎨 Paleta de Colores de Marca

La aplicación ahora utiliza los colores oficiales del logo MILLARSTIC:

- **Azul Principal:** `#0EA5E9` (sky-500)
- **Azul Oscuro:** `#0284C7` (sky-600) 
- **Verde Principal:** `#10B981` (emerald-500)
- **Verde Claro:** `#34D399` (emerald-400)

## 🚀 Usuarios de Prueba

La aplicación ya está configurada con usuarios de desarrollo en la base de datos PostgreSQL. Puedes usar las siguientes credenciales para probar los diferentes niveles de acceso:

### 👑 Administrador Principal
- **Email:** `correo@correo.cl`
- **Contraseña:** `123456`
- **Tipo:** Admin
- **Acceso:** Todas las aplicaciones y funcionalidades

### 🏢 Administrador Empresa
- **Email:** `admin@empresa.com`
- **Contraseña:** `admin123`
- **Tipo:** Admin
- **Acceso:** Sistema de Ventas y Panel de Analytics

### 📊 Manager
- **Email:** `manager@empresa.com`
- **Contraseña:** `manager123`
- **Tipo:** Manager
- **Acceso:** Gestión de Inventario y Reportes Financieros

### 👤 Usuario Básico
- **Email:** `user@empresa.com`
- **Contraseña:** `user123`
- **Tipo:** User
- **Acceso:** Portal del Empleado únicamente

## 🔧 Configuración Técnica

- **Base de datos:** PostgreSQL
- **Usuario DB:** `svelter_user`
- **Base de datos:** `svelte_db`
- **Host:** `localhost:5432`

## 🎯 Funcionalidades Implementadas

✅ Login discriminatorio por tipo de usuario
✅ Dashboards personalizados para cada rol  
✅ Validación de formularios en tiempo real
✅ Diseño moderno con colores de marca MILLARSTIC
✅ Sistema de autenticación con cookies seguras
✅ Base de datos PostgreSQL integrada
✅ Protección de rutas por tipo de usuario
✅ Paleta de colores consistente con el logo corporativo
✅ Branding MILLARSTIC integrado en toda la aplicación

## 🚀 Para Ejecutar

```bash
npm run dev
```

Luego visita http://localhost:5173 y usa cualquiera de las credenciales de arriba para probar la aplicación.
