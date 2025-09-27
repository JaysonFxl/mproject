import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
	const appId = parseInt(params.id);

	// Simulamos la base de datos de aplicaciones
	const apps = [
		{
			id: 1,
			name: 'Página Administrador 1',
			description: 'Sistema de gestión administrativa principal con herramientas avanzadas para la administración completa del sistema.',
			detailedDescription: 'Esta aplicación web proporciona un conjunto completo de herramientas administrativas diseñadas para facilitar la gestión integral del sistema MILLARSTIC. Incluye módulos de administración de usuarios, configuración del sistema, monitoreo en tiempo real, generación de reportes avanzados y herramientas de seguridad. La interfaz intuitiva permite a los administradores realizar tareas complejas de manera eficiente, con dashboards personalizables y alertas automáticas para mantener el sistema funcionando de manera óptima.',
			icon: '⚡',
			url: 'https://admin1.millarstic.com',
			category: 'Administración',
			status: 'active',
			featured: true,
			color: 'from-purple-600 to-blue-600',
			version: '2.3.1',
			lastUpdate: '15 de septiembre de 2024',
			developer: 'Equipo MILLARSTIC',
			technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
			quickActions: [
				{ name: 'Panel Principal', url: 'https://admin1.millarstic.com/dashboard', icon: '🏠' },
				{ name: 'Gestión de Usuarios', url: 'https://admin1.millarstic.com/users', icon: '👥' },
				{ name: 'Configuración', url: 'https://admin1.millarstic.com/settings', icon: '⚙️' },
				{ name: 'Reportes', url: 'https://admin1.millarstic.com/reports', icon: '📊' },
				{ name: 'Logs del Sistema', url: 'https://admin1.millarstic.com/logs', icon: '📋' }
			],
			linkedUsers: [
				{ id: 1, name: 'Juan Pérez', email: 'juan.perez@millarstic.com', role: 'Super Admin', avatar: 'JP', lastAccess: '24 de septiembre de 2024, 14:30', status: 'online' },
				{ id: 2, name: 'María González', email: 'maria.gonzalez@millarstic.com', role: 'Admin', avatar: 'MG', lastAccess: '24 de septiembre de 2024, 12:15', status: 'offline' },
				{ id: 3, name: 'Carlos Rodriguez', email: 'carlos.rodriguez@millarstic.com', role: 'Admin', avatar: 'CR', lastAccess: '23 de septiembre de 2024, 18:45', status: 'offline' },
				{ id: 4, name: 'Ana Martínez', email: 'ana.martinez@millarstic.com', role: 'Moderador', avatar: 'AM', lastAccess: '24 de septiembre de 2024, 09:20', status: 'online' }
			],
			stats: {
				totalUsers: 4,
				activeUsers: 2,
				dailyLogins: 8,
				uptime: '99.98%'
			}
		},
		{
			id: 2,
			name: 'Página Administrador 2',
			description: 'Panel de control secundario con funcionalidades específicas para supervisión y monitoreo del sistema.',
			detailedDescription: 'Aplicación especializada en el monitoreo y supervisión continua del ecosistema MILLARSTIC. Ofrece dashboards en tiempo real con métricas de rendimiento, alertas proactivas, análisis de tendencias y herramientas de diagnóstico avanzado. Esta plataforma permite a los administradores mantener una visión completa del estado del sistema, identificar posibles problemas antes de que afecten a los usuarios y optimizar el rendimiento general de todas las aplicaciones conectadas.',
			icon: '🚀',
			url: 'https://admin2.millarstic.com',
			category: 'Control',
			status: 'active',
			featured: false,
			color: 'from-emerald-600 to-teal-600',
			version: '1.8.4',
			lastUpdate: '20 de septiembre de 2024',
			developer: 'Equipo MILLARSTIC',
			technologies: ['Vue.js', 'Express', 'MongoDB', 'Socket.io'],
			quickActions: [
				{ name: 'Monitoreo en Vivo', url: 'https://admin2.millarstic.com/monitoring', icon: '📈' },
				{ name: 'Alertas Activas', url: 'https://admin2.millarstic.com/alerts', icon: '🚨' },
				{ name: 'Métricas del Sistema', url: 'https://admin2.millarstic.com/metrics', icon: '📊' },
				{ name: 'Estado de Servicios', url: 'https://admin2.millarstic.com/services', icon: '🔧' },
				{ name: 'Diagnósticos', url: 'https://admin2.millarstic.com/diagnostics', icon: '🔍' }
			],
			linkedUsers: [
				{ id: 1, name: 'Juan Pérez', email: 'juan.perez@millarstic.com', role: 'Super Admin', avatar: 'JP', lastAccess: '24 de septiembre de 2024, 15:00', status: 'online' },
				{ id: 5, name: 'Luis Hernández', email: 'luis.hernandez@millarstic.com', role: 'Técnico', avatar: 'LH', lastAccess: '24 de septiembre de 2024, 13:45', status: 'online' },
				{ id: 6, name: 'Elena Torres', email: 'elena.torres@millarstic.com', role: 'Analista', avatar: 'ET', lastAccess: '23 de septiembre de 2024, 16:30', status: 'offline' }
			],
			stats: {
				totalUsers: 3,
				activeUsers: 2,
				dailyLogins: 12,
				uptime: '99.95%'
			}
		},
		{
			id: 3,
			name: 'Panel de Usuarios',
			description: 'Gestión completa de usuarios, roles y permisos del sistema.',
			detailedDescription: 'Sistema integral de gestión de usuarios diseñado para administrar de manera eficiente todos los aspectos relacionados con la identidad y acceso en el ecosistema MILLARSTIC. Proporciona herramientas avanzadas para la creación, modificación y eliminación de usuarios, gestión de roles y permisos granulares, seguimiento de actividad de usuarios, y administración de políticas de seguridad. La interfaz permite realizar operaciones en lote, generar reportes detallados de uso y mantener un control exhaustivo sobre quién tiene acceso a qué recursos.',
			icon: '👥',
			url: '/admin/users',
			category: 'Usuarios',
			status: 'active',
			featured: false,
			color: 'from-orange-600 to-red-600',
			version: '3.1.2',
			lastUpdate: '24 de septiembre de 2024',
			developer: 'Equipo MILLARSTIC',
			technologies: ['SvelteKit', 'Drizzle ORM', 'PostgreSQL', 'bcryptjs'],
			quickActions: [
				{ name: 'Lista de Usuarios', url: '/admin/users', icon: '📋' },
				{ name: 'Crear Usuario', url: '/admin/users/create', icon: '➕' },
				{ name: 'Gestión de Roles', url: '/admin/users/roles', icon: '🎭' },
				{ name: 'Logs de Acceso', url: '/admin/users/logs', icon: '📊' },
				{ name: 'Configurar Permisos', url: '/admin/users/permissions', icon: '🔐' }
			],
			linkedUsers: [
				{ id: 1, name: 'Juan Pérez', email: 'juan.perez@millarstic.com', role: 'Super Admin', avatar: 'JP', lastAccess: '24 de septiembre de 2024, 15:30', status: 'online' },
				{ id: 2, name: 'María González', email: 'maria.gonzalez@millarstic.com', role: 'Admin', avatar: 'MG', lastAccess: '24 de septiembre de 2024, 14:20', status: 'online' },
				{ id: 7, name: 'Roberto Silva', email: 'roberto.silva@millarstic.com', role: 'HR Manager', avatar: 'RS', lastAccess: '24 de septiembre de 2024, 11:15', status: 'offline' }
			],
			stats: {
				totalUsers: 3,
				activeUsers: 2,
				dailyLogins: 15,
				uptime: '100%'
			}
		}
	];

	const app = apps.find(a => a.id === appId);
	
	if (!app) {
		throw error(404, 'Aplicación no encontrada');
	}

	return {
		app
	};
};