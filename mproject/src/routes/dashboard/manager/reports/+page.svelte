<script lang="ts">
	import type { PageData } from './$types';
	import { goto } from '$app/navigation';

	export let data: PageData;

	function goBack() {
		goto('/dashboard/manager');
	}

	function getProductivityColor(productivity: number) {
		if (productivity >= 90) return 'text-emerald-400';
		if (productivity >= 75) return 'text-sky-400';
		if (productivity >= 60) return 'text-yellow-400';
		return 'text-red-400';
	}

	function getBarHeight(value: number, max: number) {
		return Math.max((value / max) * 100, 5);
	}

	function getStatusColor(status: string) {
		return status === 'online' ? 'bg-emerald-400' : 'bg-gray-400';
	}
</script>

<svelte:head>
	<title>Reportes del Equipo - MILLARSTIC</title>
</svelte:head>

<style>
	.chart-bar {
		transition: all 0.3s ease;
	}
	.chart-bar:hover {
		opacity: 0.8;
		transform: translateY(-2px);
	}
	.progress-bar {
		transition: width 1s ease-in-out;
	}
</style>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-sky-900">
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
						<span>Dashboard Manager</span>
						<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
						</svg>
						<span class="text-white font-medium">Reportes del Equipo</span>
					</div>
				</div>

				<!-- Logo MILLARSTIC -->
				<div class="flex items-center">
					<div class="h-8 w-8 bg-gradient-to-br from-emerald-500 to-sky-500 rounded mr-2">
						<svg class="h-8 w-8 text-white p-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
						</svg>
					</div>
					<span class="text-xl font-bold text-white">MILLARSTIC</span>
				</div>
			</div>
		</div>
	</header>

	<!-- Hero Section -->
	<section class="relative py-12 overflow-hidden">
		<div class="absolute inset-0 bg-gradient-to-r from-emerald-600 to-sky-600 opacity-10"></div>
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
			<div class="text-center">
				<div class="w-20 h-20 bg-gradient-to-br from-emerald-600 to-sky-600 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-2xl">
					👥
				</div>
				<h1 class="text-4xl font-bold text-white mb-4">Reportes del Equipo</h1>
				<p class="text-xl text-gray-300 max-w-2xl mx-auto">
					Supervisa el rendimiento de tu equipo y obtén insights sobre la productividad y uso de aplicaciones
				</p>
			</div>
		</div>
	</section>

	<!-- Main Content -->
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
		
		<!-- Métricas del Equipo -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
			<div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-gray-300 text-sm">Usuarios Supervisados</p>
						<p class="text-3xl font-bold text-white">{data.stats.supervisedUsers}</p>
						<p class="text-emerald-400 text-sm flex items-center mt-2">
							<span class="mr-1">👥</span>
							Mi equipo
						</p>
					</div>
					<div class="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
						</svg>
					</div>
				</div>
			</div>

			<div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-gray-300 text-sm">Usuarios Activos</p>
						<p class="text-3xl font-bold text-white">{data.stats.activeUsers}</p>
						<p class="text-sky-400 text-sm flex items-center mt-2">
							<span class="mr-1">🟢</span>
							Conectados
						</p>
					</div>
					<div class="w-12 h-12 bg-sky-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
				</div>
			</div>

			<div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-gray-300 text-sm">Sesiones del Equipo</p>
						<p class="text-3xl font-bold text-white">{data.stats.myTeamSessions}</p>
						<p class="text-purple-400 text-sm flex items-center mt-2">
							<span class="mr-1">📈</span>
							Hoy
						</p>
					</div>
					<div class="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
						</svg>
					</div>
				</div>
			</div>

			<div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-gray-300 text-sm">Productividad Promedio</p>
						<p class="text-3xl font-bold text-white">{data.stats.avgProductivity}%</p>
						<p class="text-emerald-400 text-sm flex items-center mt-2">
							<span class="mr-1">⚡</span>
							Excelente
						</p>
					</div>
					<div class="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
						</svg>
					</div>
				</div>
			</div>
		</div>

		<!-- Gráficas del Equipo -->
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
			
			<!-- Actividad del Equipo por Hora -->
			<div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
				<h3 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					Actividad del Equipo Hoy
				</h3>
				
				<div class="flex items-end justify-between h-64 space-x-3">
					{#each data.teamActivity as activity}
						<div class="flex flex-col items-center flex-1">
							<div 
								class="chart-bar bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-lg w-full mb-2 relative group cursor-pointer"
								style="height: {getBarHeight(activity.users, 50)}%"
							>
								<div class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
									{activity.users} usuarios
								</div>
							</div>
							<span class="text-gray-300 text-xs">{activity.hour}</span>
						</div>
					{/each}
				</div>
			</div>

			<!-- Rendimiento Semanal -->
			<div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
				<h3 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
					</svg>
					Rendimiento Semanal
				</h3>
				
				<div class="space-y-4">
					{#each data.weeklyPerformance as perf}
						<div class="flex items-center justify-between">
							<span class="text-gray-300 font-medium w-12">{perf.day}</span>
							<div class="flex-1 mx-4">
								<div class="flex items-center justify-between mb-1">
									<span class="text-sm text-gray-400">Productividad</span>
									<span class="text-sm font-semibold {getProductivityColor(perf.productivity)}">{perf.productivity}%</span>
								</div>
								<div class="w-full bg-slate-700 rounded-full h-2">
									<div 
										class="progress-bar bg-gradient-to-r from-emerald-500 to-sky-500 h-2 rounded-full"
										style="width: {perf.productivity}%"
									></div>
								</div>
							</div>
							<span class="text-sky-400 font-bold text-lg w-16 text-right">{perf.tasks}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>

		<!-- Aplicaciones Supervisadas y Miembros del Equipo -->
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
			
			<!-- Uso de Aplicaciones Supervisadas -->
			<div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
				<h3 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
					</svg>
					Apps Supervisadas
				</h3>
				
				<div class="space-y-4">
					{#each data.myAppsUsage as app}
						<div class="flex items-center justify-between p-4 bg-white/10 rounded-lg hover:bg-white/15 transition-colors">
							<div class="flex items-center space-x-4">
								<div class="w-12 h-12 bg-gradient-to-br from-emerald-600 to-sky-600 rounded-lg flex items-center justify-center text-2xl">
									{app.icon}
								</div>
								<div>
									<h4 class="text-white font-semibold">{app.name}</h4>
									<p class="text-gray-400 text-sm">Aplicación supervisada</p>
								</div>
							</div>
							<div class="text-right">
								<p class="text-white font-bold text-lg">{app.accesses}</p>
								<p class="text-emerald-400 text-sm flex items-center">
									<span class="mr-1">↗️</span>
									+{app.growth}%
								</p>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Miembros del Equipo -->
			<div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
				<h3 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-2.17a6 6 0 00-11.35 0" />
					</svg>
					Mi Equipo
				</h3>
				
				<div class="space-y-4">
					{#each data.teamMembers as member}
						<div class="flex items-center space-x-4 p-4 bg-white/10 rounded-lg hover:bg-white/15 transition-colors">
							<!-- Avatar -->
							<div class="w-12 h-12 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center text-white font-semibold text-sm relative">
								{member.name.split(' ').map(n => n[0]).join('')}
								<div class="absolute -bottom-0.5 -right-0.5 w-3 h-3 {getStatusColor(member.status)} border-2 border-slate-800 rounded-full"></div>
							</div>
							
							<!-- Información del Miembro -->
							<div class="flex-1">
								<h4 class="text-white font-semibold text-sm">{member.name}</h4>
								<p class="text-gray-400 text-xs">{member.email}</p>
								<div class="flex items-center space-x-4 mt-1">
									<span class="text-xs {getProductivityColor(member.productivity)}">
										{member.productivity}% productividad
									</span>
									<span class="text-xs text-sky-400">
										{member.tasksCompleted} tareas
									</span>
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</div>