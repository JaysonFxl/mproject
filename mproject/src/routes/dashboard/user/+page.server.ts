import { redirect } from '@sveltejs/kit';

export const load = async ({ cookies }: { cookies: any }) => {
	const session = cookies.get('session');
	const userType = cookies.get('user_type');
	
	// Verificar si está autenticado
	if (!session) {
		throw redirect(302, '/');
	}
	
	// Verificar si tiene permisos de usuario básico
	if (userType !== 'user') {
		throw redirect(302, '/unauthorized');
	}
	
	return {
		userType: 'user',
		apps: [
			{
				id: 'app-e',
				name: 'Portal del Empleado',
				description: 'Información personal y beneficios',
				url: '/apps/empleado',
				status: 'active',
				icon: '👤'
			}
		]
	};
};
