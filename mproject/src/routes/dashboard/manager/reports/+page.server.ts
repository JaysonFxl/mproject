import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	// Datos limitados para managers - solo sus áreas de supervisión
	return {
		stats: {
			supervisedUsers: 156,
			activeUsers: 89,
			myTeamSessions: 456,
			avgProductivity: 87.3
		},
		teamActivity: [
			{ hour: '08:00', users: 12 },
			{ hour: '10:00', users: 34 },
			{ hour: '12:00', users: 28 },
			{ hour: '14:00', users: 41 },
			{ hour: '16:00', users: 29 },
			{ hour: '18:00', users: 15 }
		],
		myAppsUsage: [
			{ id: 1, name: 'Página Administrador 1', icon: '⚡', accesses: 234, growth: 8.5 },
			{ id: 2, name: 'Página Administrador 2', icon: '🚀', accesses: 167, growth: 12.1 }
		],
		weeklyPerformance: [
			{ day: 'Lun', productivity: 85, tasks: 23 },
			{ day: 'Mar', productivity: 92, tasks: 28 },
			{ day: 'Mié', productivity: 78, tasks: 19 },
			{ day: 'Jue', productivity: 89, tasks: 31 },
			{ day: 'Vie', productivity: 94, tasks: 35 },
			{ day: 'Sáb', productivity: 67, tasks: 12 },
			{ day: 'Dom', productivity: 45, tasks: 8 }
		],
		teamMembers: [
			{ id: 1, name: 'Pedro García', email: 'pedro.garcia@millarstic.com', productivity: 92, tasksCompleted: 28, status: 'online' },
			{ id: 2, name: 'Laura Díaz', email: 'laura.diaz@millarstic.com', productivity: 87, tasksCompleted: 24, status: 'offline' },
			{ id: 3, name: 'Miguel Santos', email: 'miguel.santos@millarstic.com', productivity: 89, tasksCompleted: 26, status: 'online' },
			{ id: 4, name: 'Carmen López', email: 'carmen.lopez@millarstic.com', productivity: 94, tasksCompleted: 31, status: 'online' }
		]
	};
};