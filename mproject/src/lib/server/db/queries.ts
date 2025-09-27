import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { user } from './schema';
import { eq } from 'drizzle-orm';
import { DATABASE_URL } from '$env/static/private';

const client = postgres(DATABASE_URL);
export const db = drizzle(client);

// Función para buscar usuario por email
export async function getUserByEmail(email: string) {
	const result = await db.select().from(user).where(eq(user.email, email)).limit(1);
	return result[0] || null;
}

// Función para crear un nuevo usuario
export async function createUser(email: string, password: string, userType: string = 'user', name?: string) {
	const id = crypto.randomUUID();
	const result = await db.insert(user).values({
		id,
		email,
		password,
		userType,
		name,
		isActive: true,
		createdAt: new Date(),
		updatedAt: new Date()
	}).returning();
	return result[0];
}

// Función para verificar contraseña (en producción deberías usar bcrypt)
export function verifyPassword(plainPassword: string, hashedPassword: string): boolean {
	// Por ahora, comparación simple para desarrollo
	// En producción, usa bcrypt.compare(plainPassword, hashedPassword)
	return plainPassword === hashedPassword;
}

// Función para hashear contraseña (en producción deberías usar bcrypt)
export function hashPassword(password: string): string {
	// Por ahora, retorna la contraseña tal como está para desarrollo
	// En producción, usa bcrypt.hash(password, 10)
	return password;
}
