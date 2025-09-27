import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
	const appId = parseInt(params.id);

	// Usuarios solo tienen acceso a información muy limitada
	const apps = [
		{
			id: 1,
			name: 'Página Administrador 1',
			description: 'Sistema de gestión administrativa con herramientas para el trabajo diario.',
			detailedDescription: 'Esta aplicación te proporciona las herramientas necesarias para realizar tu trabajo diario de manera eficiente. Incluye acceso a los módulos que necesitas según tu rol y permisos asignados.',
			icon: '⚡',
			url: 'https://admin1.millarstic.com',
			category: 'Administración',
			status: 'active',
			featured: true,
			color: 'from-purple-600 to-blue-600',
			version: '2.3.1',
			lastUpdate: '15 de septiembre de 2024',
			quickActions: [
				{ name: 'Mi Panel', url: 'https://admin1.millarstic.com/user-dashboard', icon: '🏠' },
				{ name: 'Mis Tareas', url: 'https://admin1.millarstic.com/tasks', icon: '📋' },
				{ name: 'Mi Perfil', url: 'https://admin1.millarstic.com/profile', icon: '👤' }
			],
			stats: {
				myTasks: 5,
				completedToday: 2,
				uptime: '99.98%'
			}
		},
		{
			id: 2,
			name: 'Página Administrador 2',
			description: 'Panel de herramientas secundario para consultas y reportes.',
			detailedDescription: 'Aplicación que te permite consultar información, ver reportes de tu área de trabajo y acceder a las herramientas de consulta que necesitas para tu rol.',
			icon: '🚀',
			url: 'https://admin2.millarstic.com',
			category: 'Control',
			status: 'active',
			featured: false,
			color: 'from-emerald-600 to-teal-600',
			version: '1.8.4',
			lastUpdate: '20 de septiembre de 2024',
			quickActions: [
				{ name: 'Ver Reportes', url: 'https://admin2.millarstic.com/my-reports', icon: '📊' },
				{ name: 'Consultas', url: 'https://admin2.millarstic.com/queries', icon: '🔍' },
				{ name: 'Ayuda', url: 'https://admin2.millarstic.com/help', icon: '❓' }
			],
			stats: {
				myTasks: 3,
				completedToday: 1,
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