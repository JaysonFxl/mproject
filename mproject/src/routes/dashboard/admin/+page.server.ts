import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return {
		apps: [
			{
				id: 1,
				name: 'Página Administrador 1',
				description: 'Sistema de gestión administrativa principal con herramientas avanzadas para la administración completa del sistema.',
				icon: '⚡',
				url: 'https://admin1.millarstic.com',
				category: 'Administración',
				status: 'active',
				featured: true,
				color: 'from-purple-600 to-blue-600'
			},
			{
				id: 2,
				name: 'Página Administrador 2',
				description: 'Panel de control secundario con funcionalidades específicas para supervisión y monitoreo del sistema.',
				icon: '🚀',
				url: 'https://admin2.millarstic.com',
				category: 'Control',
				status: 'active',
				featured: false,
				color: 'from-emerald-600 to-teal-600'
			},
			{
				id: 3,
				name: 'Panel de Usuarios',
				description: 'Gestión completa de usuarios, roles y permisos del sistema.',
				icon: '👥',
				url: '/admin/users',
				category: 'Usuarios',
				status: 'active',
				featured: false,
				color: 'from-orange-600 to-red-600'
			},
			{
				id: 4,
				name: 'Reportes Avanzados',
				description: 'Sistema de reportes y analytics con métricas detalladas.',
				icon: '📊',
				url: '/admin/reports',
				category: 'Analytics',
				status: 'active',
				featured: false,
				color: 'from-cyan-600 to-blue-600'
			},
			{
				id: 5,
				name: 'Configuración Global',
				description: 'Configuración general del sistema y parámetros avanzados.',
				icon: '⚙️',
				url: '/admin/settings',
				category: 'Sistema',
				status: 'active',
				featured: false,
				color: 'from-gray-600 to-slate-600'
			},
			{
				id: 6,
				name: 'Base de Datos',
				description: 'Administración y mantenimiento de la base de datos.',
				icon: '🗄️',
				url: '/admin/database',
				category: 'Datos',
				status: 'active',
				featured: false,
				color: 'from-indigo-600 to-purple-600'
			}
		]
	};
};
