import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	// Datos simulados para reportes y analíticas
	return {
		stats: {
			totalUsers: 1247,
			activeUsers: 892,
			totalApps: 6,
			totalSessions: 3456,
			dailyGrowth: 12.5,
			weeklyGrowth: 8.3,
			monthlyGrowth: 23.7
		},
		accessMetrics: {
			today: 234,
			yesterday: 198,
			thisWeek: 1456,
			thisMonth: 5789,
			avgSessionTime: '24m 13s'
		},
		mostUsedApps: [
			{ id: 1, name: 'Página Administrador 1', icon: '⚡', accesses: 2341, growth: 15.2, category: 'Administración' },
			{ id: 2, name: 'Panel de Usuarios', icon: '👥', accesses: 1876, growth: 8.7, category: 'Usuarios' },
			{ id: 3, name: 'Página Administrador 2', icon: '🚀', accesses: 1234, growth: 12.1, category: 'Control' },
			{ id: 4, name: 'Reportes Avanzados', icon: '📊', accesses: 987, growth: 5.4, category: 'Analytics' },
			{ id: 5, name: 'Configuración Global', icon: '⚙️', accesses: 765, growth: -2.1, category: 'Sistema' },
			{ id: 6, name: 'Base de Datos', icon: '🗄️', accesses: 543, growth: 3.8, category: 'Datos' }
		],
		userActivity: [
			{ hour: '00:00', users: 45 },
			{ hour: '02:00', users: 23 },
			{ hour: '04:00', users: 12 },
			{ hour: '06:00', users: 34 },
			{ hour: '08:00', users: 156 },
			{ hour: '10:00', users: 234 },
			{ hour: '12:00', users: 198 },
			{ hour: '14:00', users: 267 },
			{ hour: '16:00', users: 189 },
			{ hour: '18:00', users: 134 },
			{ hour: '20:00', users: 89 },
			{ hour: '22:00', users: 67 }
		],
		weeklyStats: [
			{ day: 'Lun', accesses: 1234, users: 234 },
			{ day: 'Mar', accesses: 1456, users: 267 },
			{ day: 'Mié', accesses: 1123, users: 198 },
			{ day: 'Jue', accesses: 1567, users: 289 },
			{ day: 'Vie', accesses: 1789, users: 312 },
			{ day: 'Sáb', accesses: 987, users: 156 },
			{ day: 'Dom', accesses: 756, users: 123 }
		],
		deviceStats: [
			{ device: 'Desktop', percentage: 65, count: 812 },
			{ device: 'Mobile', percentage: 28, count: 349 },
			{ device: 'Tablet', percentage: 7, count: 87 }
		],
		systemHealth: {
			uptime: '99.98%',
			responseTime: '142ms',
			errorRate: '0.02%',
			dbConnections: 45,
			activeConnections: 23,
			cpuUsage: 34,
			memoryUsage: 67,
			diskUsage: 42
		},
		recentActivity: [
			{ id: 1, user: 'Juan Pérez', action: 'Accedió a Panel de Usuarios', time: 'Hace 2 minutos', type: 'access' },
			{ id: 2, user: 'María González', action: 'Generó reporte mensual', time: 'Hace 5 minutos', type: 'report' },
			{ id: 3, user: 'Carlos Rodriguez', action: 'Modificó configuración', time: 'Hace 8 minutos', type: 'config' },
			{ id: 4, user: 'Ana Martínez', action: 'Creó nuevo usuario', time: 'Hace 12 minutos', type: 'user' },
			{ id: 5, user: 'Luis Hernández', action: 'Actualizó aplicación', time: 'Hace 15 minutos', type: 'system' }
		]
	};
};