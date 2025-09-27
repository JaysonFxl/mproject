import type { PageServerLoad, Actions } from './$types';
import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { redirect, fail } from '@sveltejs/kit';
import { eq, like, and } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { nanoid } from 'nanoid';

export const load: PageServerLoad = async ({ cookies, url }) => {
	const session = cookies.get('session');
	const userType = cookies.get('user_type');

	if (!session || userType !== 'admin') {
		throw redirect(302, '/');
	}

	// Obtener parámetros de búsqueda y filtros
	const search = url.searchParams.get('search') || '';
	const roleFilter = url.searchParams.get('role') || '';
	const statusFilter = url.searchParams.get('status') || '';

	try {
		// Construir la consulta con filtros
		let query = db.select().from(user);
		const conditions = [];

		if (search) {
			conditions.push(
				like(user.name, `%${search}%`)
			);
		}

		if (roleFilter) {
			conditions.push(eq(user.userType, roleFilter));
		}

		if (statusFilter !== '') {
			const isActive = statusFilter === 'active';
			conditions.push(eq(user.isActive, isActive));
		}

		if (conditions.length > 0) {
			query = query.where(and(...conditions));
		}

		const users = await query.orderBy(user.createdAt);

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
			roleFilter,
			statusFilter
		};
	} catch (error) {
		console.error('Error loading users:', error);
		return {
			users: [],
			search: '',
			roleFilter: '',
			statusFilter: ''
		};
	}
};

export const actions: Actions = {
	createUser: async ({ request }) => {
		const data = await request.formData();
		const email = data.get('email') as string;
		const password = data.get('password') as string;
		const name = data.get('name') as string;
		const userType = data.get('userType') as string;

		if (!email || !password || !name || !userType) {
			return fail(400, { error: 'Todos los campos son requeridos' });
		}

		try {
			// Verificar si el email ya existe
			const existingUser = await db.select().from(user).where(eq(user.email, email)).limit(1);
			if (existingUser.length > 0) {
				return fail(400, { error: 'El email ya está registrado' });
			}

			// Hashear la contraseña
			const hashedPassword = await bcrypt.hash(password, 10);

			// Crear el usuario
			await db.insert(user).values({
				id: nanoid(),
				email,
				password: hashedPassword,
				name,
				userType,
				isActive: true
			});

			return { success: true };
		} catch (error) {
			console.error('Error creating user:', error);
			return fail(500, { error: 'Error interno del servidor' });
		}
	},

	toggleUserStatus: async ({ request }) => {
		const data = await request.formData();
		const userId = data.get('userId') as string;
		const isActive = data.get('isActive') === 'true';

		if (!userId) {
			return fail(400, { error: 'ID de usuario requerido' });
		}

		try {
			await db.update(user)
				.set({ isActive: !isActive, updatedAt: new Date() })
				.where(eq(user.id, userId));

			return { success: true };
		} catch (error) {
			console.error('Error updating user status:', error);
			return fail(500, { error: 'Error interno del servidor' });
		}
	},

	updateUserRole: async ({ request }) => {
		const data = await request.formData();
		const userId = data.get('userId') as string;
		const newRole = data.get('newRole') as string;

		if (!userId || !newRole) {
			return fail(400, { error: 'ID de usuario y rol requeridos' });
		}

		try {
			await db.update(user)
				.set({ userType: newRole, updatedAt: new Date() })
				.where(eq(user.id, userId));

			return { success: true };
		} catch (error) {
			console.error('Error updating user role:', error);
			return fail(500, { error: 'Error interno del servidor' });
		}
	}
};