import type { PageServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ cookies }) => {
	const session = cookies.get('session');
	const userType = cookies.get('user_type');

	if (!session) {
		throw redirect(302, '/');
	}

	// Redirigir según el tipo de usuario
	if (userType === 'admin') {
		throw redirect(302, '/dashboard/admin');
	} else if (userType === 'manager') {
		throw redirect(302, '/dashboard/manager');
	} else {
		throw redirect(302, '/dashboard/user');
	}
};