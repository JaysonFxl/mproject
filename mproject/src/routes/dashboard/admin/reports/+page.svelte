<script lang="ts">
	import type { PageData } from './$types';
	import { goto } from '$app/navigation';

	export let data: PageData;

	function goBack() {
		goto('/dashboard/admin');
	}

	function getGrowthColor(growth: number) {
		return growth > 0 ? 'text-emerald-400' : 'text-red-400';
	}

	function getGrowthIcon(growth: number) {
		return growth > 0 ? '↗️' : '↘️';
	}

	function getActivityIcon(type: string) {
		switch(type) {
			case 'access': return '🔑';
			case 'report': return '📊';
			case 'config': return '⚙️';
			case 'user': return '👤';
			case 'system': return '🔧';
			default: return '📋';
		}
	}

	function getDeviceIcon(device: string) {
		switch(device) {
			case 'Desktop': return '🖥️';
			case 'Mobile': return '📱';
			case 'Tablet': return '📱';
			default: return '💻';
		}
	}

	function getBarHeight(value: number, max: number) {
		return Math.max((value / max) * 100, 5);
	}
</script>

<svelte:head>
	<title>Reportes y Analíticas - MILLARSTIC</title>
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
	.metric-card {
		transition: all 0.3s ease;
	}
	.metric-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
	}
</style>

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
						<span class="text-white font-medium">Reportes y Analíticas</span>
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

	<!-- Hero Section -->
	<section class="relative py-12 overflow-hidden">
		<div class="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-10"></div>
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
			<div class="text-center">
				<div class="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-2xl">
					📊
				</div>
				<h1 class="text-4xl font-bold text-white mb-4">Reportes y Analíticas</h1>
				<p class="text-xl text-gray-300 max-w-2xl mx-auto">
					Obtén insights detallados sobre el uso del sistema, rendimiento de aplicaciones y actividad de usuarios
				</p>
			</div>
		</div>
	</section>

	<!-- Main Content -->
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
		
		<!-- Métricas Principales -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
			<div class="metric-card bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-gray-400 text-sm">Total Usuarios</p>
						<p class="text-3xl font-bold text-white">{data.stats.totalUsers.toLocaleString()}</p>
						<p class="text-emerald-400 text-sm flex items-center mt-2">
							<span class="mr-1">↗️</span>
							+{data.stats.dailyGrowth}% hoy
						</p>
					</div>
					<div class="w-12 h-12 bg-sky-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
						</svg>
					</div>
				</div>
			</div>

			<div class="metric-card bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-gray-400 text-sm">Usuarios Activos</p>
						<p class="text-3xl font-bold text-white">{data.stats.activeUsers.toLocaleString()}</p>
						<p class="text-emerald-400 text-sm flex items-center mt-2">
							<span class="mr-1">↗️</span>
							+{data.stats.weeklyGrowth}% esta semana
						</p>
					</div>
					<div class="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
				</div>
			</div>

			<div class="metric-card bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-gray-400 text-sm">Total Sesiones</p>
						<p class="text-3xl font-bold text-white">{data.stats.totalSessions.toLocaleString()}</p>
						<p class="text-emerald-400 text-sm flex items-center mt-2">
							<span class="mr-1">↗️</span>
							+{data.stats.monthlyGrowth}% este mes
						</p>
					</div>
					<div class="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
						</svg>
					</div>
				</div>
			</div>

			<div class="metric-card bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-gray-400 text-sm">Tiempo Promedio</p>
						<p class="text-3xl font-bold text-white">{data.accessMetrics.avgSessionTime}</p>
						<p class="text-sky-400 text-sm flex items-center mt-2">
							<span class="mr-1">⏱️</span>
							Por sesión
						</p>
					</div>
					<div class="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
						<svg class="h-6 w-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
				</div>
			</div>
		</div>

		<!-- Gráficas y Analíticas -->
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
			
			<!-- Actividad de Usuarios por Hora -->
			<div class="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
				<h3 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
					</svg>
					Actividad por Hora
				</h3>
				
				<div class="flex items-end justify-between h-64 space-x-2">
					{#each data.userActivity as activity}
						<div class="flex flex-col items-center flex-1">
							<div 
								class="chart-bar bg-gradient-to-t from-sky-600 to-sky-400 rounded-t-lg w-full mb-2 relative group cursor-pointer"
								style="height: {getBarHeight(activity.users, 300)}%"
							>
								<div class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
									{activity.users} usuarios
								</div>
							</div>
							<span class="text-gray-400 text-xs">{activity.hour}</span>
						</div>
					{/each}
				</div>
			</div>

			<!-- Estadísticas Semanales -->
			<div class="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
				<h3 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
					</svg>
					Rendimiento Semanal
				</h3>
				
				<div class="space-y-4">
					{#each data.weeklyStats as stat}
						<div class="flex items-center justify-between">
							<span class="text-gray-300 font-medium w-12">{stat.day}</span>
							<div class="flex-1 mx-4">
								<div class="flex items-center justify-between mb-1">
									<span class="text-sm text-gray-400">Accesos</span>
									<span class="text-sm text-white font-semibold">{stat.accesses.toLocaleString()}</span>
								</div>
								<div class="w-full bg-slate-700 rounded-full h-2">
									<div 
										class="progress-bar bg-gradient-to-r from-emerald-500 to-sky-500 h-2 rounded-full"
										style="width: {(stat.accesses / 2000) * 100}%"
									></div>
								</div>
							</div>
							<span class="text-emerald-400 font-bold text-lg w-16 text-right">{stat.users}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>

		<!-- Aplicaciones más Usadas y Estado del Sistema -->
		<div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
			
			<!-- Aplicaciones Más Usadas -->
			<div class="lg:col-span-2 bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
				<h3 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
					</svg>
					Aplicaciones Más Usadas
				</h3>
				
				<div class="space-y-4">
					{#each data.mostUsedApps as app}
						<div class="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
							<div class="flex items-center space-x-4">
								<div class="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-2xl">
									{app.icon}
								</div>
								<div>
									<h4 class="text-white font-semibold">{app.name}</h4>
									<p class="text-gray-400 text-sm">{app.category}</p>
								</div>
							</div>
							<div class="text-right">
								<p class="text-white font-bold text-lg">{app.accesses.toLocaleString()}</p>
								<p class="text-sm flex items-center {getGrowthColor(app.growth)}">
									<span class="mr-1">{getGrowthIcon(app.growth)}</span>
									{Math.abs(app.growth)}%
								</p>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Estado del Sistema -->
			<div class="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
				<h3 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
					</svg>
					Estado del Sistema
				</h3>
				
				<div class="space-y-6">
					<!-- Uptime -->
					<div>
						<div class="flex justify-between items-center mb-2">
							<span class="text-gray-300">Disponibilidad</span>
							<span class="text-emerald-400 font-bold">{data.systemHealth.uptime}</span>
						</div>
						<div class="w-full bg-slate-700 rounded-full h-2">
							<div class="bg-emerald-500 h-2 rounded-full" style="width: 99.98%"></div>
						</div>
					</div>
					
					<!-- CPU Usage -->
					<div>
						<div class="flex justify-between items-center mb-2">
							<span class="text-gray-300">CPU</span>
							<span class="text-sky-400 font-bold">{data.systemHealth.cpuUsage}%</span>
						</div>
						<div class="w-full bg-slate-700 rounded-full h-2">
							<div class="bg-sky-500 h-2 rounded-full" style="width: {data.systemHealth.cpuUsage}%"></div>
						</div>
					</div>
					
					<!-- Memory Usage -->
					<div>
						<div class="flex justify-between items-center mb-2">
							<span class="text-gray-300">Memoria</span>
							<span class="text-orange-400 font-bold">{data.systemHealth.memoryUsage}%</span>
						</div>
						<div class="w-full bg-slate-700 rounded-full h-2">
							<div class="bg-orange-500 h-2 rounded-full" style="width: {data.systemHealth.memoryUsage}%"></div>
						</div>
					</div>
					
					<!-- Response Time -->
					<div class="bg-white/5 rounded-lg p-4">
						<div class="flex items-center justify-between">
							<span class="text-gray-300">Tiempo de Respuesta</span>
							<span class="text-emerald-400 font-bold">{data.systemHealth.responseTime}</span>
						</div>
					</div>
					
					<!-- Error Rate -->
					<div class="bg-white/5 rounded-lg p-4">
						<div class="flex items-center justify-between">
							<span class="text-gray-300">Tasa de Errores</span>
							<span class="text-emerald-400 font-bold">{data.systemHealth.errorRate}</span>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Estadísticas por Dispositivo y Actividad Reciente -->
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
			
			<!-- Estadísticas por Dispositivo -->
			<div class="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
				<h3 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
					</svg>
					Accesos por Dispositivo
				</h3>
				
				<div class="space-y-6">
					{#each data.deviceStats as device}
						<div class="flex items-center justify-between">
							<div class="flex items-center space-x-3">
								<span class="text-2xl">{getDeviceIcon(device.device)}</span>
								<span class="text-white font-medium">{device.device}</span>
							</div>
							<div class="flex items-center space-x-4">
								<div class="w-24 bg-slate-700 rounded-full h-2">
									<div 
										class="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
										style="width: {device.percentage}%"
									></div>
								</div>
								<span class="text-cyan-400 font-bold w-12 text-right">{device.percentage}%</span>
								<span class="text-gray-400 text-sm w-16 text-right">({device.count})</span>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Actividad Reciente -->
			<div class="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
				<h3 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					Actividad Reciente
				</h3>
				
				<div class="space-y-4">
					{#each data.recentActivity as activity}
						<div class="flex items-start space-x-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
							<span class="text-xl">{getActivityIcon(activity.type)}</span>
							<div class="flex-1">
								<h4 class="text-white font-medium text-sm">{activity.user}</h4>
								<p class="text-gray-300 text-sm">{activity.action}</p>
								<p class="text-gray-500 text-xs mt-1">{activity.time}</p>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</div>