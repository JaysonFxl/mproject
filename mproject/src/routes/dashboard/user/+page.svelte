<script lang="ts">
	import { goto } from '$app/navigation';
	
	export let data;
	
	function logout() {
		document.cookie = 'session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		document.cookie = 'user_type=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		goto('/');
	}
	
	function goToApp(appId: number) {
		goto(`/dashboard/user/app/${appId}`);
	}
</script>

<svelte:head>
	<title>Dashboard Usuario - MILLARSTIC</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
	<!-- Header -->
	<header class="bg-white/10 backdrop-blur-lg border-b border-white/20">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center py-6">
				<div class="flex items-center">
					<div class="h-10 w-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center mr-3">
						<svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
						</svg>
					</div>
					<div>
						<h1 class="text-xl font-bold text-white">MILLARSTIC</h1>
						<p class="text-sm text-gray-300">Portal del Usuario</p>
					</div>
				</div>
				
				<div class="flex items-center space-x-4">
					<div class="text-right">
						<p class="text-sm font-medium text-white">Usuario</p>
						<p class="text-xs text-gray-300">user@empresa.com</p>
					</div>
					<button
						on:click={logout}
						class="bg-red-500/20 hover:bg-red-500/30 text-red-200 px-4 py-2 rounded-lg transition-colors duration-200"
					>
						Cerrar sesión
					</button>
				</div>
			</div>
		</div>
	</header>

	<!-- Main Content -->
	<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
		<!-- Welcome Section -->
		<div class="mb-8">
			<h2 class="text-3xl font-bold text-white mb-2">¡Hola Usuario!</h2>
			<p class="text-gray-300">Bienvenido a tu espacio personal</p>
		</div>

		<!-- Quick Info Cards -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
			<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
				<div class="flex items-center">
					<div class="h-12 w-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-2xl font-bold text-white">Activo</p>
						<p class="text-gray-300">Estado de cuenta</p>
					</div>
				</div>
			</div>
			
			<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
				<div class="flex items-center">
					<div class="h-12 w-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8a1 1 0 011-1h3z" />
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-2xl font-bold text-white">1</p>
						<p class="text-gray-300">App Disponible</p>
					</div>
				</div>
			</div>
		</div>

		<!-- Application -->
		<div class="mb-8">
			<h3 class="text-xl font-semibold text-white mb-6">Tu Aplicación</h3>
			
			<div class="max-w-md">
				{#each data.apps as app}
					<button
						class="w-full bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 cursor-pointer group text-left"
						on:click={() => goToApp(app.id)}
					>
						<div class="flex items-start justify-between mb-4">
							<div class="text-4xl">{app.icon}</div>
							<span class="bg-green-500/20 text-green-300 text-xs px-2 py-1 rounded-full">
								{app.status === 'active' ? 'Activa' : 'Inactiva'}
							</span>
						</div>
						
						<h4 class="text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-colors">
							{app.name}
						</h4>
						<p class="text-gray-300 text-sm mb-4">{app.description}</p>
						
						<div class="flex items-center text-emerald-400 text-sm font-medium">
							Acceder
							<svg class="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
							</svg>
						</div>
					</button>
				{/each}
			</div>
		</div>

		<!-- Help Section -->
		<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
			<h3 class="text-lg font-semibold text-white mb-4">Necesitas ayuda?</h3>
			<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div class="flex items-start">
					<div class="h-10 w-10 bg-sky-500/20 rounded-lg flex items-center justify-center mr-3 mt-1">
						<svg class="h-5 w-5 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
					<div>
						<h4 class="text-white font-medium mb-1">Centro de Ayuda</h4>
						<p class="text-gray-300 text-sm">Encuentra respuestas a preguntas frecuentes</p>
					</div>
				</div>
				
				<div class="flex items-start">
					<div class="h-10 w-10 bg-emerald-500/20 rounded-lg flex items-center justify-center mr-3 mt-1">
						<svg class="h-5 w-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
						</svg>
					</div>
					<div>
						<h4 class="text-white font-medium mb-1">Contactar Soporte</h4>
						<p class="text-gray-300 text-sm">Envía un ticket de soporte</p>
					</div>
				</div>
			</div>
		</div>
	</main>
</div>
