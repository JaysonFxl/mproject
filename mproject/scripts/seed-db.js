import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { user } from '../src/lib/server/db/schema';

// Configuración de la base de datos
const DATABASE_URL = "postgres://svelter_user:1429@localhost:5432/svelte_db";
const client = postgres(DATABASE_URL);
const db = drizzle(client);

async function seedDatabase() {
	console.log('🌱 Iniciando seeding de la base de datos...');

	try {
		// Insertar usuarios de desarrollo
		const users = [
			{
				id: crypto.randomUUID(),
				email: 'correo@correo.cl',
				password: '123456', // En producción, esto debería estar hasheado
				userType: 'admin',
				name: 'Usuario Administrador',
				isActive: true,
				createdAt: new Date(),
				updatedAt: new Date()
			},
			{
				id: crypto.randomUUID(),
				email: 'admin@empresa.com',
				password: 'admin123',
				userType: 'admin',
				name: 'Administrador Principal',
				isActive: true,
				createdAt: new Date(),
				updatedAt: new Date()
			},
			{
				id: crypto.randomUUID(),
				email: 'manager@empresa.com',
				password: 'manager123',
				userType: 'manager',
				name: 'Manager de Operaciones',
				isActive: true,
				createdAt: new Date(),
				updatedAt: new Date()
			},
			{
				id: crypto.randomUUID(),
				email: 'user@empresa.com',
				password: 'user123',
				userType: 'user',
				name: 'Usuario Básico',
				isActive: true,
				createdAt: new Date(),
				updatedAt: new Date()
			}
		];

		for (const userData of users) {
			try {
				await db.insert(user).values(userData);
				console.log(`✅ Usuario creado: ${userData.email} (${userData.userType})`);
			} catch (error) {
				if (error.message.includes('duplicate key')) {
					console.log(`⚠️  Usuario ya existe: ${userData.email}`);
				} else {
					console.error(`❌ Error creando usuario ${userData.email}:`, error.message);
				}
			}
		}

		console.log('🎉 Seeding completado exitosamente!');
		console.log('\n📝 Credenciales de desarrollo:');
		console.log('==============================');
		console.log('Admin Principal: correo@correo.cl / 123456');
		console.log('Admin Empresa: admin@empresa.com / admin123');
		console.log('Manager: manager@empresa.com / manager123');
		console.log('Usuario: user@empresa.com / user123');
		console.log('==============================\n');

	} catch (error) {
		console.error('❌ Error durante el seeding:', error);
	} finally {
		await client.end();
		process.exit(0);
	}
}

seedDatabase();
