import pkg from 'pg';
const { Client } = pkg;

// Configuración de la base de datos
const client = new Client({
	user: 'svelter_user',
	host: 'localhost',
	database: 'svelte_db',
	password: '1429',
	port: 5432,
});

async function seedDatabase() {
	console.log('🌱 Iniciando seeding de la base de datos...');

	try {
		await client.connect();
		console.log('✅ Conectado a PostgreSQL');

		// Insertar usuarios de desarrollo
		const users = [
			{
				id: crypto.randomUUID(),
				email: 'correo@correo.cl',
				password: '123456',
				userType: 'admin',
				name: 'Usuario Administrador'
			},
			{
				id: crypto.randomUUID(),
				email: 'admin@empresa.com',
				password: 'admin123',
				userType: 'admin',
				name: 'Administrador Principal'
			},
			{
				id: crypto.randomUUID(),
				email: 'manager@empresa.com',
				password: 'manager123',
				userType: 'manager',
				name: 'Manager de Operaciones'
			},
			{
				id: crypto.randomUUID(),
				email: 'user@empresa.com',
				password: 'user123',
				userType: 'user',
				name: 'Usuario Básico'
			},
			{
				id: crypto.randomUUID(),
				email: 'editor@empresa.com',
				password: 'editor123',
				userType: 'manager',
				name: 'Editor de Contenido',
				isActive: true
			},
			{
				id: crypto.randomUUID(),
				email: 'lector@empresa.com',
				password: 'lector123',
				userType: 'user',
				name: 'Lector Principal',
				isActive: true
			},
			{
				id: crypto.randomUUID(),
				email: 'bloqueado@empresa.com',
				password: 'bloqueado123',
				userType: 'user',
				name: 'Usuario Bloqueado',
				isActive: false
			},
			{
				id: crypto.randomUUID(),
				email: 'supervisor@empresa.com',
				password: 'supervisor123',
				userType: 'manager',
				name: 'Supervisor de Area',
				isActive: true
			}
		];

		for (const userData of users) {
			try {
				const query = `
					INSERT INTO "user" (id, email, password, user_type, name, is_active, created_at, updated_at)
					VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
				`;
				const values = [
					userData.id,
					userData.email,
					userData.password,
					userData.userType,
					userData.name,
					userData.isActive !== undefined ? userData.isActive : true,
					new Date(),
					new Date()
				];

				await client.query(query, values);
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
