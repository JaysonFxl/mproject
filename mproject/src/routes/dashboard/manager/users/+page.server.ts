import type { PageServerLoad } from './$types';
import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { redirect } from '@sveltejs/kit';
import { like, and, eq } from 'drizzle-orm';

export const load: PageServerLoad = async ({ cookies, url }) => {
	const session = cookies.get('session');
	const userType = cookies.get('user_type');

	if (!session || userType !== 'manager') {
		throw redirect(302, '/');
	}

	// Obtener parámetros de búsqueda y filtros
	const search = url.searchParams.get('search') || '';
	const statusFilter = url.searchParams.get('status') || '';

	try {
		// Construir la consulta con filtros (managers solo pueden ver usuarios básicos)
		const conditions = [eq(user.userType, 'user')];

		if (search) {
			conditions.push(
				like(user.name, `%${search}%`)
			);
		}

		if (statusFilter !== '') {
			const isActive = statusFilter === 'active';
			conditions.push(eq(user.isActive, isActive));
		}

		const users = await db.select()
			.from(user)
			.where(and(...conditions))
			.orderBy(user.createdAt);

		return {
			users: users.map(u => ({
				id: u.id,
				email: u.email,
				name: u.name,
				userType: u.userType,
				isActive: u.isActive,
				createdAt: u.createdAt
			})),
			search,
			statusFilter
		};
	} catch (error) {
		console.error('Error loading users:', error);
		return {
			users: [],
			search: '',
			statusFilter: ''
		};
	}
};