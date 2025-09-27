import { redirect } from '@sveltejs/kit';

export const load = async ({ cookies }: { cookies: any }) => {
	const session = cookies.get('session');
	const userType = cookies.get('user_type');
	
	// Verificar si está autenticado
	if (!session) {
		throw redirect(302, '/');
	}
	
	// Verificar si tiene permisos de manager
	if (userType !== 'manager') {
		throw redirect(302, '/unauthorized');
	}
	
	return {
		userType: 'manager',
		apps: [
			{
				id: 'app-c',
				name: 'Gestión de Inventario',
				description: 'Control de stock y productos',
				url: '/apps/inventario',
				status: 'active',
				icon: '📦'
			},
			{
				id: 'app-d',
				name: 'Reportes Financieros',
				description: 'Estados financieros y balances',
				url: '/apps/finanzas',
				status: 'active',
				icon: '💹'
			}
		]
	};
};
