<script lang="ts">
	import type { PageData } from './$types';
	import { goto } from '$app/navigation';

	export let data: PageData;
	
	const { app } = data;

	function goBack() {
		goto('/dashboard/admin');
	}

	function openQuickAction(url: string) {
		if (url.startsWith('http')) {
			window.open(url, '_blank');
		} else {
			goto(url);
		}
	}

	function openMainApp() {
		if (app.url.startsWith('http')) {
			window.open(app.url, '_blank');
		} else {
			goto(app.url);
		}
	}

	function getStatusColor(status: string) {
		return status === 'online' ? 'bg-emerald-400' : 'bg-gray-400';
	}

	function getRoleColor(role: string) {
		switch (role.toLowerCase()) {
			case 'super admin': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
			case 'admin': return 'bg-sky-500/20 text-sky-300 border-sky-500/30';
			case 'moderador': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
			case 'técnico': return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
			case 'analista': return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
			case 'hr manager': return 'bg-pink-500/20 text-pink-300 border-pink-500/30';
			default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
		}
	}
</script>

<svelte:head>
	<title>{app.name} - MILLARSTIC</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
	<!-- Header -->
	<header class="relative z-10 bg-gradient-to-b from-black/80 to-transparent border-b border-white/10">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center py-6">
				<div class="flex items-center space-x-4">
					<!-- Botón Volver -->
					<button
						on:click={goBack}
						class="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-200 group"
					>
						<svg class="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
						</svg>
						<span class="text-sm font-medium">Volver al Dashboard</span>
					</button>
					
					<!-- Breadcrumb -->
					<div class="flex items-center space-x-2 text-sm text-gray-400">
						<span>Dashboard</span>
						<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
						</svg>
						<span>Aplicaciones</span>
						<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
						</svg>
						<span class="text-white font-medium">{app.name}</span>
					</div>
				</div>

				<!-- Logo MILLARSTIC -->
				<div class="flex items-center">
					<div class="h-8 w-8 bg-gradient-to-br from-sky-500 to-emerald-500 rounded mr-2">
						<svg class="h-8 w-8 text-white p-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
						</svg>
					</div>
					<span class="text-xl font-bold text-white">MILLARSTIC</span>
				</div>
			</div>
		</div>
	</header>

	<!-- Hero Section de la Aplicación -->
	<section class="relative py-12 overflow-hidden">
		<div class="absolute inset-0 bg-gradient-to-r {app.color} opacity-10"></div>
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
			<div class="flex items-start space-x-6">
				<!-- Icono de la App -->
				<div class="flex-shrink-0">
					<div class="w-24 h-24 bg-gradient-to-br {app.color} rounded-2xl flex items-center justify-center text-4xl shadow-2xl">
						{app.icon}
					</div>
				</div>
				
				<!-- Información Principal -->
				<div class="flex-1">
					<div class="flex items-center space-x-4 mb-3">
						<h1 class="text-4xl font-bold text-white">{app.name}</h1>
						<span class="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-sm font-medium border border-emerald-500/30">
							{app.status === 'active' ? 'Activa' : 'Inactiva'}
						</span>
					</div>
					
					<p class="text-xl text-gray-300 mb-4 max-w-3xl">{app.description}</p>
					
					<!-- Metadatos -->
					<div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
						<div class="bg-white/5 backdrop-blur-sm rounded-lg p-3">
							<p class="text-gray-400 text-sm">Categoría</p>
							<p class="text-white font-semibold">{app.category}</p>
						</div>
						<div class="bg-white/5 backdrop-blur-sm rounded-lg p-3">
							<p class="text-gray-400 text-sm">Versión</p>
							<p class="text-white font-semibold">{app.version}</p>
						</div>
						<div class="bg-white/5 backdrop-blur-sm rounded-lg p-3">
							<p class="text-gray-400 text-sm">Uptime</p>
							<p class="text-emerald-400 font-semibold">{app.stats.uptime}</p>
						</div>
						<div class="bg-white/5 backdrop-blur-sm rounded-lg p-3">
							<p class="text-gray-400 text-sm">Última Actualización</p>
							<p class="text-white font-semibold text-sm">{app.lastUpdate}</p>
						</div>
					</div>
					
					<!-- Botón Principal -->
					<button
						on:click={openMainApp}
						class="bg-gradient-to-r {app.color} hover:opacity-90 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
					>
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
						</svg>
						<span>Abrir Aplicación</span>
					</button>
				</div>
			</div>
		</div>
	</section>

	<!-- Contenido Principal -->
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
		<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
			
			<!-- Columna Izquierda: Descripción y Accesos Rápidos -->
			<div class="lg:col-span-2 space-y-8">
				
				<!-- Descripción Detallada -->
				<div class="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
					<h2 class="text-2xl font-bold text-white mb-4 flex items-center">
						<svg class="h-6 w-6 mr-3 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
						Descripción Detallada
					</h2>
					<p class="text-gray-300 leading-relaxed text-lg">{app.detailedDescription}</p>
				</div>

				<!-- Accesos Rápidos -->
				<div class="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
					<h2 class="text-2xl font-bold text-white mb-6 flex items-center">
						<svg class="h-6 w-6 mr-3 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
						</svg>
						Accesos Rápidos
					</h2>
					
					<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
						{#each app.quickActions as action}
							<button
								on:click={() => openQuickAction(action.url)}
								class="group flex items-center space-x-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
							>
								<div class="w-12 h-12 bg-gradient-to-br {app.color} rounded-lg flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
									{action.icon}
								</div>
								<div class="text-left">
									<h3 class="text-white font-semibold group-hover:text-sky-300 transition-colors">{action.name}</h3>
									<p class="text-gray-400 text-sm">Ir a {action.name.toLowerCase()}</p>
								</div>
								<svg class="h-5 w-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
								</svg>
							</button>
						{/each}
					</div>
				</div>

				<!-- Información Técnica -->
				<div class="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
					<h2 class="text-2xl font-bold text-white mb-6 flex items-center">
						<svg class="h-6 w-6 mr-3 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
						</svg>
						Información Técnica
					</h2>
					
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<h3 class="text-white font-semibold mb-3">Desarrollador</h3>
							<p class="text-gray-300">{app.developer}</p>
						</div>
						<div>
							<h3 class="text-white font-semibold mb-3">Tecnologías</h3>
							<div class="flex flex-wrap gap-2">
								{#each app.technologies as tech}
									<span class="px-3 py-1 bg-sky-500/20 text-sky-300 rounded-full text-sm border border-sky-500/30">
										{tech}
									</span>
								{/each}
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Columna Derecha: Usuarios y Estadísticas -->
			<div class="space-y-8">
				
				<!-- Estadísticas Rápidas -->
				<div class="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
					<h3 class="text-xl font-bold text-white mb-4 flex items-center">
						<svg class="h-5 w-5 mr-2 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
						</svg>
						Estadísticas
					</h3>
					
					<div class="space-y-4">
						<div class="flex justify-between items-center">
							<span class="text-gray-300">Total de Usuarios</span>
							<span class="text-white font-bold text-xl">{app.stats.totalUsers}</span>
						</div>
						<div class="flex justify-between items-center">
							<span class="text-gray-300">Usuarios Activos</span>
							<span class="text-emerald-400 font-bold text-xl">{app.stats.activeUsers}</span>
						</div>
						<div class="flex justify-between items-center">
							<span class="text-gray-300">Logins Hoy</span>
							<span class="text-sky-400 font-bold text-xl">{app.stats.dailyLogins}</span>
						</div>
					</div>
				</div>

				<!-- Usuarios Vinculados -->
				<div class="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
					<h3 class="text-xl font-bold text-white mb-6 flex items-center justify-between">
						<div class="flex items-center">
							<svg class="h-5 w-5 mr-2 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-2.17a6 6 0 00-11.35 0" />
							</svg>
							Usuarios Vinculados
						</div>
						<span class="text-sm text-gray-400">({app.linkedUsers.length})</span>
					</h3>
					
					<div class="space-y-4">
						{#each app.linkedUsers as user}
							<div class="flex items-center space-x-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
								<!-- Avatar -->
								<div class="w-10 h-10 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-semibold text-sm relative">
									{user.avatar}
									<div class="absolute -bottom-0.5 -right-0.5 w-3 h-3 {getStatusColor(user.status)} border-2 border-slate-800 rounded-full"></div>
								</div>
								
								<!-- Información del Usuario -->
								<div class="flex-1 min-w-0">
									<h4 class="text-white font-semibold text-sm truncate">{user.name}</h4>
									<p class="text-gray-400 text-xs truncate">{user.email}</p>
									<p class="text-gray-500 text-xs">{user.lastAccess}</p>
								</div>
								
								<!-- Rol -->
								<div class="flex-shrink-0">
									<span class="px-2 py-1 rounded-full text-xs font-medium border {getRoleColor(user.role)}">
										{user.role}
									</span>
								</div>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</div>
</div>