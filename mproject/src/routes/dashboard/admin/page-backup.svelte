<script lang="ts">
	import { goto } from '$app/navigation';
	
	export let data;
	
	function logout() {
		// Aquí puedes hacer una llamada al servidor para limpiar la sesión
		document.cookie = 'session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		document.cookie = 'user_type=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		goto('/');
	}
	
	function goToApp(url: string) {
		// Aquí puedes navegar a la aplicación específica
		window.open(url, '_blank');
	}
</script>

<svelte:head>
	<title>Dashboard Administrador - MILLARSTIC</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-sky-900 to-emerald-900">
	<!-- Header -->
	<header class="bg-white/10 backdrop-blur-lg border-b border-white/20">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center py-6">
				<div class="flex items-center">
					<div class="h-10 w-10 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-lg flex items-center justify-center mr-3">
						<svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
						</svg>
					</div>
					<div>
						<h1 class="text-xl font-bold text-white">MILLARSTIC</h1>
						<p class="text-sm text-gray-300">Panel de Administrador</p>
					</div>
				</div>
				
				<div class="flex items-center space-x-4">
					<div class="text-right">
						<p class="text-sm font-medium text-white">Administrador</p>
						<p class="text-xs text-gray-300">admin@empresa.com</p>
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
			<h2 class="text-3xl font-bold text-white mb-2">¡Bienvenido de vuelta!</h2>
			<p class="text-gray-300">Gestiona tus aplicaciones desde un solo lugar</p>
		</div>

		<!-- Stats Cards -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
			<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
				<div class="flex items-center">
					<div class="h-12 w-12 bg-green-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-2xl font-bold text-white">{data.apps?.filter((app: any) => app.status === 'active').length || 0}</p>
						<p class="text-gray-300">Apps Activas</p>
					</div>
				</div>
			</div>
			
			<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
				<div class="flex items-center">
					<div class="h-12 w-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-2xl font-bold text-white">1,234</p>
						<p class="text-gray-300">Usuarios Totales</p>
					</div>
				</div>
			</div>
			
			<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
				<div class="flex items-center">
					<div class="h-12 w-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-2xl font-bold text-white">98.5%</p>
						<p class="text-gray-300">Uptime</p>
					</div>
				</div>
			</div>
		</div>

		<!-- Applications Grid -->
		<div class="mb-8">
			<h3 class="text-xl font-semibold text-white mb-6">Tus Aplicaciones</h3>
			
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{#each data.apps as app}
					<button
						class="w-full bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200 cursor-pointer group text-left"
						on:click={() => goToApp(app.url)}>
						<div class="flex items-start justify-between mb-4">
							<div class="text-3xl">{app.icon}</div>
							<span class="bg-green-500/20 text-green-300 text-xs px-2 py-1 rounded-full">
								{app.status === 'active' ? 'Activa' : 'Inactiva'}
							</span>
						</div>
						
						<h4 class="text-lg font-semibold text-white mb-2 group-hover:text-sky-300 transition-colors">
							{app.name}
						</h4>
						<p class="text-gray-300 text-sm mb-4">{app.description}</p>
						
						<div class="flex items-center text-sky-400 text-sm font-medium">
							Abrir aplicación
							<svg class="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
							</svg>
						</div>
					</button>
				{/each}
				
				<!-- Add New App Card -->
				<div class="bg-white/5 backdrop-blur-lg rounded-xl p-6 border-2 border-dashed border-white/20 hover:border-white/40 transition-all duration-200 cursor-pointer group flex items-center justify-center min-h-[200px]">
					<div class="text-center">
						<div class="h-12 w-12 bg-white/10 rounded-lg flex items-center justify-center mx-auto mb-3">
							<svg class="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
							</svg>
						</div>
						<p class="text-gray-300 font-medium">Agregar nueva aplicación</p>
					</div>
				</div>
			</div>
		</div>
	</main>
</div>
