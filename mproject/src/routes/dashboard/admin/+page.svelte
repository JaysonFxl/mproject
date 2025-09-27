<script lang="ts">
	import { goto } from '$app/navigation';
	
	export let data;
	
	let showNotifications = false;
	
	// Notificaciones dummy
	const notifications = [
		{
			id: 1,
			title: "Usuario agregado",
			message: "Juan Pérez fue agregado como nuevo usuario",
			time: "Hace 5 minutos",
			type: "user",
			read: false
		},
		{
			id: 2,
			title: "Nueva aplicación",
			message: "Maria López agregó una nueva app al sistema",
			time: "Hace 15 minutos",
			type: "app",
			read: false
		},
		{
			id: 3,
			title: "Usuario bloqueado",
			message: "El usuario carlos@empresa.com ha sido bloqueado",
			time: "Hace 1 hora",
			type: "warning",
			read: true
		},
		{
			id: 4,
			title: "Backup completado",
			message: "El backup automático se completó exitosamente",
			time: "Hace 2 horas",
			type: "system",
			read: true
		},
		{
			id: 5,
			title: "Rol actualizado",
			message: "Ana García fue promovida a Manager",
			time: "Hace 3 horas",
			type: "user",
			read: true
		}
	];
	
	function toggleNotifications() {
		showNotifications = !showNotifications;
	}
	
	function getNotificationIcon(type: string) {
		switch(type) {
			case 'user':
				return 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z';
			case 'app':
				return 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10';
			case 'warning':
				return 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z';
			case 'system':
				return 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z';
			default:
				return 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z';
		}
	}
	
	function getNotificationColor(type: string) {
		switch(type) {
			case 'user':
				return 'text-sky-400 bg-sky-400/20';
			case 'app':
				return 'text-emerald-400 bg-emerald-400/20';
			case 'warning':
				return 'text-yellow-400 bg-yellow-400/20';
			case 'system':
				return 'text-purple-400 bg-purple-400/20';
			default:
				return 'text-gray-400 bg-gray-400/20';
		}
	}
	
	$: unreadCount = notifications.filter(n => !n.read).length;
	
	function logout() {
		document.cookie = 'session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		document.cookie = 'user_type=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		goto('/');
	}
	
	function goToApp(appId: number) {
		goto(`/dashboard/admin/app/${appId}`);
	}
</script>

<svelte:head>
	<title>Dashboard Administrador - MILLARSTIC</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
	<!-- Header Netflix-style -->
	<header class="relative z-10 bg-gradient-to-b from-black/80 to-transparent">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center py-4">
				<div class="flex items-center space-x-8">
					<!-- Logo -->
					<div class="flex items-center">
						<div class="h-8 w-8 bg-gradient-to-br from-sky-500 to-emerald-500 rounded mr-2">
							<svg class="h-8 w-8 text-white p-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
							</svg>
						</div>
						<span class="text-2xl font-bold text-white">MILLARSTIC</span>
					</div>
					
					<!-- Navigation -->
					<nav class="hidden md:flex space-x-6">
						<button class="text-white hover:text-gray-300 transition-colors">Inicio</button>
						<button class="text-gray-400 hover:text-white transition-colors">Aplicaciones</button>
						<button class="text-gray-400 hover:text-white transition-colors">Configuración</button>
					</nav>
				</div>
				
				<!-- User menu -->
				<div class="flex items-center space-x-4">
					<div class="text-right hidden sm:block">
						<p class="text-sm font-medium text-white">Administrador</p>
						<p class="text-xs text-gray-400">admin@empresa.com</p>
					</div>
					
					<!-- Botón de Notificaciones -->
					<div class="relative">
						<button
							on:click={toggleNotifications}
							class="relative p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200"
							aria-label="Notificaciones"
						>
							<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
							</svg>
							{#if unreadCount > 0}
								<span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
									{unreadCount}
								</span>
							{/if}
						</button>
					</div>
					
					<div class="relative">
						<button class="h-8 w-8 bg-gradient-to-br from-sky-500 to-emerald-500 rounded flex items-center justify-center text-white text-sm font-bold">
							A
						</button>
					</div>
					<button
						on:click={logout}
						class="text-gray-400 hover:text-white transition-colors"
						aria-label="Cerrar sesión"
					>
						<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
						</svg>
					</button>
				</div>
			</div>
		</div>
	</header>

	<!-- Hero Section -->
	<section class="relative px-4 sm:px-6 lg:px-8 pt-8 pb-16">
		<div class="max-w-7xl mx-auto">
			<!-- Featured App Banner -->
			{#if data.apps && data.apps[0]}
				<div class="relative overflow-hidden rounded-2xl bg-gradient-to-r {data.apps[0].color} p-8 mb-12 shadow-2xl">
					<div class="relative z-10 max-w-2xl">
						<div class="flex items-center mb-4">
							<span class="text-4xl mr-4">{data.apps[0].icon}</span>
							<span class="bg-white/20 text-white text-xs px-3 py-1 rounded-full">DESTACADO</span>
						</div>
						<h1 class="text-4xl sm:text-5xl font-bold text-white mb-4">{data.apps[0].name}</h1>
						<p class="text-xl text-white/90 mb-6">{data.apps[0].description}</p>
						<div class="flex space-x-4">
							<button
								on:click={() => goToApp(data.apps[0].url)}
								class="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center"
							>
								<svg class="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
									<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
								</svg>
								Abrir Aplicación
							</button>
							<button class="bg-white/20 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors">
								Más información
							</button>
						</div>
					</div>
					<!-- Background decoration -->
					<div class="absolute inset-0 bg-gradient-to-r from-transparent to-black/20"></div>
					<div class="absolute top-0 right-0 w-1/2 h-full opacity-10">
						<div class="h-full flex items-center justify-center text-white text-9xl">
							{data.apps[0].icon}
						</div>
					</div>
				</div>
			{/if}

			<!-- Applications Grid -->
			<div class="mb-8">
				<h2 class="text-2xl font-bold text-white mb-6 flex items-center">
					<svg class="h-6 w-6 mr-3 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
					</svg>
					Todas las Aplicaciones
				</h2>
				
				<div class="grid grid-cols-3 gap-6 ml-0">
					{#each data.apps.slice(0, 2) as app, index}
						<button
							class="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br {app.color} hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
							on:click={() => goToApp(app.id)}
						>
							<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
							<div class="h-full flex flex-col items-center justify-center p-3">
								<div class="text-3xl sm:text-4xl mb-2 transform group-hover:scale-110 transition-transform">
									{app.icon}
								</div>
							</div>
							<div class="absolute bottom-0 left-0 right-0 p-3 text-white">
								<h3 class="font-semibold text-sm sm:text-base leading-tight">{app.name}</h3>
								<p class="text-xs text-white/80 mt-1">{app.category}</p>
							</div>
							<div class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
						</button>
					{/each}
					
					<!-- Botón de Agregar Web -->
					<button
						class="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-slate-600/50 to-slate-800/50 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl border-2 border-dashed border-white/30"
					>
						<div class="h-full flex flex-col items-center justify-center p-3">
							<div class="text-white/60 transform group-hover:scale-110 transition-transform">
								<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
								</svg>
							</div>
							<p class="text-white/60 text-sm font-medium mt-2">Agregar Web</p>
						</div>
					</button>
				</div>
			</div>

			<!-- Quick Actions -->
			<div class="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
				<h3 class="text-lg font-semibold text-white mb-4 flex items-center">
					<svg class="h-5 w-5 mr-2 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
					</svg>
					Acciones Rápidas
				</h3>
				<div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
					<button 
						on:click={() => goto('/dashboard/admin/users')}
						class="flex flex-col items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
					>
						<svg class="h-6 w-6 text-sky-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
						</svg>
						<span class="text-white text-sm">Usuarios</span>
					</button>
					<button 
						on:click={() => goto('/dashboard/admin/reports')}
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
		</div>
	</section>
</div>

<!-- Panel de Notificaciones -->
{#if showNotifications}
	<!-- Overlay -->
	<div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" on:click={toggleNotifications}></div>
{/if}

<!-- Panel lateral -->
<div class="fixed top-0 right-0 h-full w-96 bg-slate-800/95 backdrop-blur-lg border-l border-white/10 shadow-2xl transform transition-transform duration-300 ease-in-out z-50 {showNotifications ? 'translate-x-0' : 'translate-x-full'}">
	<div class="flex flex-col h-full">
		<!-- Header del panel -->
		<div class="flex items-center justify-between p-6 border-b border-white/10">
			<div class="flex items-center">
				<svg class="h-6 w-6 text-sky-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
				</svg>
				<h2 class="text-xl font-bold text-white">Centro de Notificaciones</h2>
			</div>
			<button
				on:click={toggleNotifications}
				class="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
			>
				<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
		</div>
		
		<!-- Estadísticas rápidas -->
		<div class="p-6 border-b border-white/10">
			<div class="flex items-center justify-between">
				<span class="text-gray-300 text-sm">Total de notificaciones</span>
				<span class="text-white font-semibold">{notifications.length}</span>
			</div>
			<div class="flex items-center justify-between mt-2">
				<span class="text-gray-300 text-sm">No leídas</span>
				<span class="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">{unreadCount}</span>
			</div>
		</div>
		
		<!-- Lista de notificaciones -->
		<div class="flex-1 overflow-y-auto">
			{#each notifications as notification (notification.id)}
				<div class="p-4 border-b border-white/5 hover:bg-white/5 transition-colors {!notification.read ? 'bg-sky-500/10' : ''}">
					<div class="flex items-start space-x-3">
						<!-- Ícono de la notificación -->
						<div class="flex-shrink-0 w-8 h-8 rounded-lg {getNotificationColor(notification.type)} flex items-center justify-center">
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{getNotificationIcon(notification.type)}" />
							</svg>
						</div>
						
						<!-- Contenido -->
						<div class="flex-1 min-w-0">
							<div class="flex items-center justify-between">
								<h4 class="text-sm font-medium text-white truncate">{notification.title}</h4>
								{#if !notification.read}
									<div class="flex-shrink-0 w-2 h-2 bg-sky-400 rounded-full"></div>
								{/if}
							</div>
							<p class="text-sm text-gray-300 mt-1 leading-relaxed">{notification.message}</p>
							<p class="text-xs text-gray-500 mt-2">{notification.time}</p>
						</div>
					</div>
				</div>
			{/each}
		</div>
		
		<!-- Footer del panel -->
		<div class="p-6 border-t border-white/10 bg-slate-900/50">
			<div class="flex space-x-3">
				<button class="flex-1 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
					Marcar todas como leídas
				</button>
				<button class="flex-1 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
					Ver todas
				</button>
			</div>
		</div>
	</div>
</div>
