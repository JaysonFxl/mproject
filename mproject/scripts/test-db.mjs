import pkg from 'pg';
const { Client } = pkg;

const client = new Client({
	user: 'svelter_user',
	host: 'localhost',
	database: 'svelte_db',
	password: '1429',
	port: 5432,
});

async function testConnection() {
	try {
		await client.connect();
		console.log('✅ Conexión a PostgreSQL exitosa');
		
		// Verificar que los usuarios existen
		const result = await client.query('SELECT email, user_type, name FROM "user"');
		console.log('\n📋 Usuarios en la base de datos:');
		console.log('=====================================');
		result.rows.forEach(user => {
			console.log(`📧 ${user.email} | 👤 ${user.user_type} | 📝 ${user.name}`);
		});
		console.log('=====================================\n');
		
	} catch (error) {
		console.error('❌ Error conectando a PostgreSQL:', error.message);
	} finally {
		await client.end();
	}
}

testConnection();
