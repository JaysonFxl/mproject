# 📋 Interfaz de Gestión de Usuarios - MILLARSTIC

## 🎯 Descripción General

La interfaz de Gestión de Usuarios es un módulo completo que permite administrar usuarios del sistema MILLARSTIC con diferentes niveles de acceso y funcionalidades según el rol del usuario autenticado.

## 🌟 Características Principales

### ✨ Funcionalidades Core
- **Lista de usuarios** con información detallada
- **Buscador** por nombre de usuario
- **Filtros avanzados** por rol y estado
- **Creación de usuarios** con modal interactivo
- **Gestión de roles** (admin, manager, user)
- **Control de estado** (activo/bloqueado)
- **Interfaz responsiva** y consistente con el diseño del sistema

### 🎨 Diseño y UX
- **Colores consistentes** con la marca MILLARSTIC
- **Gradientes** sky-500 a emerald-500
- **Glassmorphism** con efectos de blur y transparencias
- **Iconografía coherente** con Heroicons
- **Feedback visual** para todas las acciones
- **Modal de confirmación** para acciones críticas

## 🏗️ Estructura de Archivos

```
src/routes/dashboard/
├── admin/
│   └── users/
│       ├── +page.server.ts    # Lógica del servidor para admin
│       └── +page.svelte       # Interfaz completa de gestión
├── manager/
│   └── users/
│       ├── +page.server.ts    # Lógica del servidor para manager
│       └── +page.svelte       # Vista de solo lectura
└── +page.server.ts            # Redirección según rol

src/lib/components/
├── ConfirmModal.svelte        # Modal de confirmación reutilizable
└── LoginForm.svelte           # Formulario de login existente
```

## 👥 Roles y Permisos

### 🔴 Administrador (admin)
- **Acceso completo** a gestión de usuarios
- **Crear** nuevos usuarios
- **Modificar roles** de otros usuarios
- **Activar/Bloquear** usuarios
- **Ver todos los usuarios** del sistema
- **Filtrar por** rol y estado

### 🟡 Gestor (manager)
- **Solo lectura** de usuarios básicos
- **No puede** crear usuarios
- **No puede** modificar roles
- **No puede** cambiar estados
- **Ver solo usuarios** con rol "user"
- **Filtrar por** estado únicamente

### 🟢 Usuario (user)
- **Sin acceso** a gestión de usuarios
- **Redirigido** a su dashboard personal

## 🔧 Funcionalidades Técnicas

### 🔍 Sistema de Búsqueda y Filtros
```typescript
// Búsqueda por nombre
like(user.name, `%${search}%`)

// Filtro por rol (solo admin)
eq(user.userType, roleFilter)

// Filtro por estado
eq(user.isActive, statusFilter === 'active')
```

### 🛡️ Seguridad y Validaciones
- **Validación de sesión** en cada request
- **Verificación de rol** antes de mostrar funcionalidades
- **Hasheo de contraseñas** con bcryptjs
- **Sanitización** de inputs del formulario
- **Confirmación** para acciones destructivas

### 📊 Estados de Usuario
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  userType: 'admin' | 'manager' | 'user';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

## 🎯 Actions del Servidor

### 📝 createUser
- **Validación** de campos obligatorios
- **Verificación** de email único
- **Hasheo** de contraseña
- **Inserción** en base de datos

### 🔄 toggleUserStatus
- **Cambio** de estado activo/bloqueado
- **Actualización** de timestamp
- **Validación** de permisos

### 👤 updateUserRole
- **Modificación** de rol de usuario
- **Actualización** de timestamp
- **Solo disponible** para administradores

## 🎨 Paleta de Colores

### 🌈 Colores Principales
```css
--millarstic-blue-primary: #0EA5E9;    /* Sky-500 */
--millarstic-green-primary: #10B981;   /* Emerald-500 */
--millarstic-slate-900: #0F172A;       /* Fondo principal */
```

### 🏷️ Badges de Roles
- **Admin**: `bg-red-500/20 text-red-200`
- **Manager**: `bg-yellow-500/20 text-yellow-200`
- **User**: `bg-green-500/20 text-green-200`

### 🚦 Estados
- **Activo**: `bg-green-500/20 text-green-200`
- **Bloqueado**: `bg-red-500/20 text-red-200`

## 📱 Características Responsivas

### 🖥️ Desktop
- **Tabla completa** con todas las columnas
- **Filtros expandidos** en línea
- **Modal centrado** con ancho fijo

### 📱 Mobile
- **Tabla responsive** con scroll horizontal
- **Filtros apilados** verticalmente
- **Modal adaptativo** al ancho de pantalla

## 🔄 Flujo de Usuario

### 🚀 Administrador
1. **Login** como admin
2. **Acceso** al dashboard principal
3. **Click** en "Usuarios" (acciones rápidas)
4. **Visualización** de lista completa
5. **Filtrado/Búsqueda** según necesidad
6. **Creación** de nuevo usuario (opcional)
7. **Gestión** de roles y estados

### 📋 Manager
1. **Login** como manager
2. **Acceso** al dashboard de gestor
3. **Click** en "Usuarios" (acciones rápidas)
4. **Visualización** de usuarios básicos únicamente
5. **Filtrado** por estado (sin creación ni edición)

## 🔧 Configuración y Setup

### 📦 Dependencias Requeridas
```json
{
  "bcryptjs": "^2.4.3",
  "nanoid": "^5.0.7",
  "drizzle-orm": "^0.40.0"
}
```

### 🗄️ Schema de Base de Datos
```sql
CREATE TABLE "user" (
  id TEXT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  user_type VARCHAR(50) DEFAULT 'user',
  name VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## 🚀 Próximas Mejoras

### 🔮 Funcionalidades Planeadas
- [ ] **Paginación** para listas grandes
- [ ] **Exportación** de datos de usuarios
- [ ] **Bulk actions** para múltiples usuarios
- [ ] **Histórico** de cambios de usuario
- [ ] **Roles personalizados** configurables
- [ ] **Notificaciones** en tiempo real
- [ ] **Integración** con sistemas externos

### 🎨 Mejoras de UX
- [ ] **Skeleton loaders** durante carga
- [ ] **Animaciones** de transición mejoradas
- [ ] **Tooltips** informativos
- [ ] **Shortcuts** de teclado
- [ ] **Drag & drop** para acciones

## 📚 Recursos y Referencias

### 🎨 Librerías de Diseño
- **Tailwind CSS** 4.0 - Framework CSS
- **Heroicons** - Iconografía
- **Glassmorphism** - Efectos visuales

### 🔧 Tecnologías
- **SvelteKit** 2.22 - Framework principal
- **TypeScript** 5.0 - Tipado estático
- **Drizzle ORM** 0.40 - ORM para base de datos
- **PostgreSQL** - Base de datos

---

**🎯 Objetivo:** Proporcionar una interfaz completa, segura y fácil de usar para la gestión de usuarios en el sistema MILLARSTIC, manteniendo la consistencia visual y funcional con el resto de la aplicación.