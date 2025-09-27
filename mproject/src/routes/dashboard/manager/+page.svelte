<script lang="ts">
	import { goto } from '$app/navigation';
	
	export let data;
	
	function logout() {
		document.cookie = 'session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		document.cookie = 'user_type=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		goto('/');
	}
	
	function goToApp(appId: number) {
		goto(`/dashboard/manager/app/${appId}`);
	}
</script>

<svelte:head>
	<title>Dashboard Manager - MILLARSTIC</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-sky-900">
	<!-- Header -->
	<header class="bg-white/10 backdrop-blur-lg border-b border-white/20">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center py-6">
				<div class="flex items-center">
					<div class="h-10 w-10 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-lg flex items-center justify-center mr-3">
						<svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
						</svg>
					</div>
					<div>
						<h1 class="text-xl font-bold text-white">MILLARSTIC</h1>
						<p class="text-sm text-gray-300">Panel de Manager</p>
					</div>
				</div>
				
				<div class="flex items-center space-x-4">
					<div class="text-right">
						<p class="text-sm font-medium text-white">Manager</p>
						<p class="text-xs text-gray-300">manager@empresa.com</p>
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
			<h2 class="text-3xl font-bold text-white mb-2">Panel de Gestión</h2>
			<p class="text-gray-300">Accede a tus herramientas de gestión empresarial</p>
		</div>

		<!-- Stats Cards -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
			<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
				<div class="flex items-center">
					<div class="h-12 w-12 bg-sky-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-2xl font-bold text-white">2,847</p>
						<p class="text-gray-300">Productos</p>
					</div>
				</div>
			</div>
			
			<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
				<div class="flex items-center">
					<div class="h-12 w-12 bg-green-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-2xl font-bold text-white">$124,530</p>
						<p class="text-gray-300">Ingresos</p>
					</div>
				</div>
			</div>
			
			<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
				<div class="flex items-center">
					<div class="h-12 w-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
					<div class="ml-4">
						<p class="text-2xl font-bold text-white">45</p>
						<p class="text-gray-300">Pendientes</p>
					</div>
				</div>
			</div>
		</div>

		<!-- Applications Grid -->
		<div class="mb-8">
			<h3 class="text-xl font-semibold text-white mb-6">Aplicaciones Disponibles</h3>
			
			<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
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
							Abrir aplicación
							<svg class="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
							</svg>
						</div>
					</button>
				{/each}
			</div>
		</div>

		<!-- Quick Actions -->
		<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 mb-8">
			<h3 class="text-lg font-semibold text-white mb-4 flex items-center">
				<svg class="h-5 w-5 mr-2 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
				</svg>
				Acciones Rápidas
			</h3>
			<div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
				<button 
					on:click={() => goto('/dashboard/manager/users')}
					class="flex flex-col items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
				>
					<svg class="h-6 w-6 text-sky-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
					</svg>
					<span class="text-white text-sm">Usuarios</span>
				</button>
				<button 
					on:click={() => goto('/dashboard/manager/reports')}
					class="flex flex-col items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
				>
					<svg class="h-6 w-6 text-emerald-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
					</svg>
					<span class="text-white text-sm">Reportes</span>
				</button>
				<button class="flex flex-col items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
					<svg class="h-6 w-6 text-purple-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
					</svg>
					<span class="text-white text-sm">Configuración</span>
				</button>
				<button class="flex flex-col items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
					<svg class="h-6 w-6 text-yellow-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<span class="text-white text-sm">Ayuda</span>
				</button>
			</div>
		</div>

		<!-- Recent Activity -->
		<div class="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
			<h3 class="text-lg font-semibold text-white mb-4">Actividad Reciente</h3>
			<div class="space-y-3">
				<div class="flex items-center justify-between py-2">
					<div class="flex items-center">
						<div class="h-8 w-8 bg-blue-500/20 rounded-full flex items-center justify-center mr-3">
							<span class="text-blue-400 text-xs">📦</span>
						</div>
						<span class="text-gray-300">Inventario actualizado - 15 productos</span>
					</div>
					<span class="text-xs text-gray-500">Hace 2 horas</span>
				</div>
				<div class="flex items-center justify-between py-2">
					<div class="flex items-center">
						<div class="h-8 w-8 bg-green-500/20 rounded-full flex items-center justify-center mr-3">
							<span class="text-green-400 text-xs">💹</span>
						</div>
						<span class="text-gray-300">Reporte financiero generado</span>
					</div>
					<span class="text-xs text-gray-500">Hace 4 horas</span>
				</div>
				<div class="flex items-center justify-between py-2">
					<div class="flex items-center">
						<div class="h-8 w-8 bg-yellow-500/20 rounded-full flex items-center justify-center mr-3">
							<span class="text-yellow-400 text-xs">⚠️</span>
						</div>
						<span class="text-gray-300">Stock bajo detectado en 3 productos</span>
					</div>
					<span class="text-xs text-gray-500">Hace 6 horas</span>
				</div>
			</div>
		</div>
	</main>
</div>
