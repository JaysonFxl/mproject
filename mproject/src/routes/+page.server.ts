import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { getUserByEmail, verifyPassword } from '$lib/server/db/queries';

export const actions: Actions = {
	login: async ({ request, cookies }) => {
		const formData = await request.formData();
		const email = formData.get('email') as string;
		const password = formData.get('password') as string;

		// Validaciones básicas
		if (!email || !password) {
			return fail(400, {
				error: 'Email y contraseña son requeridos'
			});
		}

		// Validar formato de email
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			return fail(400, {
				error: 'Formato de email inválido'
			});
		}

		let user;
		
		try {
			// Buscar usuario en la base de datos
			user = await getUserByEmail(email);
		} catch (error) {
			console.error('Database error during login:', error);
			return fail(500, {
				error: 'Error interno del servidor. Inténtalo de nuevo más tarde.'
			});
		}
		
		if (!user) {
			return fail(400, {
				error: 'Credenciales incorrectas. Verifica tu email y contraseña.'
			});
		}

		// Verificar si el usuario está activo
		if (!user.isActive) {
			return fail(400, {
				error: 'Tu cuenta está desactivada. Contacta al administrador.'
			});
		}

		// Verificar contraseña
		if (!verifyPassword(password, user.password)) {
			return fail(400, {
				error: 'Credenciales incorrectas. Verifica tu email y contraseña.'
			});
		}

		// Crear sesión
		const sessionToken = crypto.randomUUID();
		
		cookies.set('session', sessionToken, {
			path: '/',
			maxAge: 60 * 60 * 24 * 7, // 7 días
			httpOnly: true,
			secure: true,
			sameSite: 'strict'
		});
		
		cookies.set('user_type', user.userType, {
			path: '/',
			maxAge: 60 * 60 * 24 * 7,
			httpOnly: true,
			secure: true,
			sameSite: 'strict'
		});

		cookies.set('user_id', user.id, {
			path: '/',
			maxAge: 60 * 60 * 24 * 7,
			httpOnly: true,
			secure: true,
			sameSite: 'strict'
		});
		
		// Redirigir según el tipo de usuario
		switch (user.userType) {
			case 'admin':
				throw redirect(302, '/dashboard/admin');
			case 'manager':
				throw redirect(302, '/dashboard/manager');
			case 'user':
				throw redirect(302, '/dashboard/user');
			default:
				throw redirect(302, '/dashboard/user');
		}
	}
};
