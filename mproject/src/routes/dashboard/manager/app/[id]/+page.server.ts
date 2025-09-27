import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
	const appId = parseInt(params.id);

	// Simulamos la base de datos de aplicaciones (misma que admin pero con permisos limitados)
	const apps = [
		{
			id: 1,
			name: 'Página Administrador 1',
			description: 'Sistema de gestión administrativa principal con herramientas avanzadas para la administración completa del sistema.',
			detailedDescription: 'Esta aplicación web proporciona un conjunto completo de herramientas administrativas diseñadas para facilitar la gestión integral del sistema MILLARSTIC. Incluye módulos de administración de usuarios, configuración del sistema, monitoreo en tiempo real, generación de reportes avanzados y herramientas de seguridad.',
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
				{ name: 'Ver Reportes', url: 'https://admin1.millarstic.com/reports', icon: '📊' },
				{ name: 'Consultar Logs', url: 'https://admin1.millarstic.com/logs', icon: '📋' }
			],
			// Managers solo ven usuarios de nivel user
			linkedUsers: [
				{ id: 8, name: 'Pedro García', email: 'pedro.garcia@millarstic.com', role: 'User', avatar: 'PG', lastAccess: '24 de septiembre de 2024, 14:30', status: 'online' },
				{ id: 9, name: 'Laura Díaz', email: 'laura.diaz@millarstic.com', role: 'User', avatar: 'LD', lastAccess: '24 de septiembre de 2024, 12:15', status: 'offline' },
				{ id: 10, name: 'Miguel Santos', email: 'miguel.santos@millarstic.com', role: 'User', avatar: 'MS', lastAccess: '23 de septiembre de 2024, 18:45', status: 'offline' }
			],
			stats: {
				totalUsers: 3,
				activeUsers: 1,
				dailyLogins: 5,
				uptime: '99.98%'
			}
		},
		{
			id: 2,
			name: 'Página Administrador 2',
			description: 'Panel de control secundario con funcionalidades específicas para supervisión y monitoreo del sistema.',
			detailedDescription: 'Aplicación especializada en el monitoreo y supervisión continua del ecosistema MILLARSTIC. Ofrece dashboards en tiempo real con métricas de rendimiento, alertas proactivas y análisis de tendencias para mantener un control del sistema.',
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
				{ name: 'Ver Monitoreo', url: 'https://admin2.millarstic.com/monitoring', icon: '📈' },
				{ name: 'Consultar Métricas', url: 'https://admin2.millarstic.com/metrics', icon: '📊' },
				{ name: 'Estado de Servicios', url: 'https://admin2.millarstic.com/services', icon: '🔧' }
			],
			linkedUsers: [
				{ id: 11, name: 'Carmen López', email: 'carmen.lopez@millarstic.com', role: 'User', avatar: 'CL', lastAccess: '24 de septiembre de 2024, 15:00', status: 'online' },
				{ id: 12, name: 'Raúl Mendoza', email: 'raul.mendoza@millarstic.com', role: 'User', avatar: 'RM', lastAccess: '24 de septiembre de 2024, 13:45', status: 'online' }
			],
			stats: {
				totalUsers: 2,
				activeUsers: 2,
				dailyLogins: 8,
				uptime: '99.95%'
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