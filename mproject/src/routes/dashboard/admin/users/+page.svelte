<script lang="ts">
	import { goto } from '$app/navigation';
	import { enhance } from '$app/forms';
	import { page } from '$app/stores';
	import ConfirmModal from '$lib/components/ConfirmModal.svelte';
	
	export let data;
	
	let showCreateModal = false;
	let showFilters = false;
	let loading = false;
	
	// Estados para confirmaciones
	let confirmModal = {
		show: false,
		title: '',
		message: '',
		type: 'warning' as 'warning' | 'danger' | 'info',
		onConfirm: () => {}
	};
	
	// Estados para el formulario de creación
	let formData = {
		email: '',
		password: '',
		name: '',
		userType: 'user'
	};
	
	function logout() {
		document.cookie = 'session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		document.cookie = 'user_type=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		goto('/');
	}
	
	function goToDashboard() {
		goto('/dashboard/admin');
	}
	
	function getRoleLabel(role: string) {
		const roles = {
			admin: 'Administrador',
			manager: 'Gestor', 
			user: 'Usuario'
		};
		return roles[role] || role;
	}
	
	function getRoleBadgeClass(role: string) {
		const classes = {
			admin: 'bg-red-500/20 text-red-200 border-red-500/30',
			manager: 'bg-yellow-500/20 text-yellow-200 border-yellow-500/30',
			user: 'bg-green-500/20 text-green-200 border-green-500/30'
		};
		return classes[role] || 'bg-gray-500/20 text-gray-200 border-gray-500/30';
	}
	
	function formatDate(date: Date | string) {
		const d = new Date(date);
		return d.toLocaleDateString('es-ES', {
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		});
	}
	
	function resetForm() {
		formData = {
			email: '',
			password: '',
			name: '',
			userType: 'user'
		};
	}
	
	function handleCreateUser() {
		return async ({ result }) => {
			loading = false;
			if (result.type === 'success') {
				showCreateModal = false;
				resetForm();
				// Recargar la página para mostrar el nuevo usuario
				window.location.reload();
			}
		};
	}
	
	function handleToggleStatus() {
		return async ({ result }) => {
			if (result.type === 'success') {
				// Recargar la página para mostrar el cambio
				window.location.reload();
			}
		};
	}
	
	function handleUpdateRole() {
		return async ({ result }) => {
			if (result.type === 'success') {
				// Recargar la página para mostrar el cambio
				window.location.reload();
			}
		};
	}
	
	function confirmToggleStatus(userId: string, userName: string, isActive: boolean) {
		const action = isActive ? 'bloquear' : 'activar';
		const actionCapitalized = isActive ? 'Bloquear' : 'Activar';
		
		confirmModal = {
			show: true,
			title: `${actionCapitalized} Usuario`,
			message: `¿Estás seguro de que quieres ${action} a ${userName}? ${isActive ? 'El usuario no podrá acceder al sistema.' : 'El usuario podrá acceder al sistema nuevamente.'}`,
			type: isActive ? 'warning' : 'info',
			onConfirm: () => {
				// Crear y enviar el formulario
				const form = document.createElement('form');
				form.method = 'POST';
				form.action = '?/toggleUserStatus';
				
				const userIdInput = document.createElement('input');
				userIdInput.type = 'hidden';
				userIdInput.name = 'userId';
				userIdInput.value = userId;
				
				const isActiveInput = document.createElement('input');
				isActiveInput.type = 'hidden';
				isActiveInput.name = 'isActive';
				isActiveInput.value = isActive.toString();
				
				form.appendChild(userIdInput);
				form.appendChild(isActiveInput);
				document.body.appendChild(form);
				form.submit();
			}
		};
	}
</script>

<svelte:head>
	<title>Gestión de Usuarios - MILLARSTIC</title>
	<style>
		/* Estilos específicos para los selects de roles */
		.role-select {
			appearance: none;
			background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
			background-position: right 0.5rem center;
			background-repeat: no-repeat;
			background-size: 1rem 1rem;
			padding-right: 2rem;
		}
		
		/* Forzar estilos para todas las opciones */
		select option,
		.role-select option,
		.form-select option {
			background-color: #1e293b !important;
			background: #1e293b !important;
			color: #f1f5f9 !important;
			padding: 0.75rem !important;
			border: none !important;
			font-weight: 500 !important;
		}
		
		select option:hover,
		.role-select option:hover,
		.form-select option:hover {
			background-color: #334155 !important;
			background: #334155 !important;
			color: #ffffff !important;
		}
		
		select option:checked,
		select option:focus,
		select option[selected] {
			background-color: #0ea5e9 !important;
			background: #0ea5e9 !important;
			color: #ffffff !important;
			font-weight: 600 !important;
		}
		
		/* Mejorar el dropdown container */
		select:focus {
			outline: none;
			box-shadow: 0 0 0 2px rgba(14, 165, 233, 0.5);
			border-color: #0ea5e9;
		}
		
		/* Para navegadores WebKit */
		select::-webkit-scrollbar {
			width: 8px;
		}
		
		select::-webkit-scrollbar-track {
			background: #1e293b;
		}
		
		select::-webkit-scrollbar-thumb {
			background: #334155;
			border-radius: 4px;
		}
		
		select::-webkit-scrollbar-thumb:hover {
			background: #475569;
		}
	</style>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
	<!-- Header Netflix-style -->
	<header class="relative z-10 bg-gradient-to-b from-black/80 to-transparent">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center py-4">
				<div class="flex items-center space-x-8">
					<!-- Logo -->
					<button on:click={goToDashboard} class="flex items-center hover:opacity-80 transition-opacity">
						<div class="h-8 w-8 bg-gradient-to-br from-sky-500 to-emerald-500 rounded mr-2">
							<svg class="h-8 w-8 text-white p-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
							</svg>
						</div>
						<span class="text-2xl font-bold text-white">MILLARSTIC</span>
					</button>
					
					<!-- Navigation -->
					<nav class="hidden md:flex space-x-6">
						<button on:click={goToDashboard} class="text-gray-400 hover:text-white transition-colors">Inicio</button>
						<button class="text-white hover:text-gray-300 transition-colors">Usuarios</button>
						<button class="text-gray-400 hover:text-white transition-colors">Configuración</button>
					</nav>
				</div>
				
				<!-- User menu -->
				<div class="flex items-center space-x-4">
					<div class="text-right hidden sm:block">
						<p class="text-sm font-medium text-white">Administrador</p>
						<p class="text-xs text-gray-400">admin@empresa.com</p>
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

	<!-- Main Content -->
	<section class="relative px-4 sm:px-6 lg:px-8 pt-8 pb-16">
		<div class="max-w-7xl mx-auto">
			<!-- Page Header -->
			<div class="mb-8">
				<div class="flex items-center justify-between">
					<div>
						<h1 class="text-3xl font-bold text-white mb-2 flex items-center">
							<svg class="h-8 w-8 mr-3 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
							</svg>
							Gestión de Usuarios
						</h1>
						<p class="text-gray-400">Administra usuarios, roles y permisos del sistema</p>
					</div>
					<button
						on:click={() => showCreateModal = true}
						class="bg-gradient-to-r from-sky-500 to-emerald-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-sky-600 hover:to-emerald-600 transition-all duration-200 flex items-center"
					>
						<svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
						</svg>
						Crear Usuario
					</button>
				</div>
			</div>

			<!-- Search and Filters -->
			<div class="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 mb-8">
				<div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
					<!-- Search Bar -->
					<form method="GET" class="flex-1 max-w-md">
						<div class="relative">
							<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
								<svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
								</svg>
							</div>
							<input
								type="text"
								name="search"
								value={data.search}
								placeholder="Buscar por nombre..."
								class="block w-full pl-10 pr-3 py-3 border-0 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:bg-white/10 transition-all duration-200"
							/>
						</div>
						<!-- Hidden inputs para mantener filtros -->
						<input type="hidden" name="role" value={data.roleFilter} />
						<input type="hidden" name="status" value={data.statusFilter} />
					</form>

					<!-- Filters -->
					<div class="flex items-center space-x-4">
						<button
							on:click={() => showFilters = !showFilters}
							class="flex items-center px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
						>
							<svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z" />
							</svg>
							Filtros
						</button>
						
						<span class="text-gray-400">
							{data.users.length} usuario{data.users.length !== 1 ? 's' : ''}
						</span>
					</div>
				</div>

				<!-- Filtros expandibles -->
				{#if showFilters}
					<form method="GET" class="mt-4 pt-4 border-t border-white/10">
						<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
							<!-- Filtro por rol -->
							<div>
								<label class="block text-sm font-medium text-gray-200 mb-2">Rol</label>
								<select
									name="role"
									value={data.roleFilter}
									class="block w-full px-3 py-2 border-0 rounded-lg bg-white/5 text-white focus:ring-2 focus:ring-sky-500 focus:bg-white/10 transition-all duration-200 form-select"
								>
									<option value="" class="bg-slate-800 text-white">Todos los roles</option>
									<option value="admin" class="bg-slate-800 text-white">Administrador</option>
									<option value="manager" class="bg-slate-800 text-white">Gestor</option>
									<option value="user" class="bg-slate-800 text-white">Usuario</option>
								</select>
							</div>

							<!-- Filtro por estado -->
							<div>
								<label class="block text-sm font-medium text-gray-200 mb-2">Estado</label>
								<select
									name="status"
									value={data.statusFilter}
									class="block w-full px-3 py-2 border-0 rounded-lg bg-white/5 text-white focus:ring-2 focus:ring-sky-500 focus:bg-white/10 transition-all duration-200 form-select"
								>
									<option value="" class="bg-slate-800 text-white">Todos los estados</option>
									<option value="active" class="bg-slate-800 text-white">Activo</option>
									<option value="inactive" class="bg-slate-800 text-white">Bloqueado</option>
								</select>
							</div>

							<!-- Botones de acción -->
							<div class="flex items-end space-x-2">
								<button
									type="submit"
									class="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
								>
									Aplicar
								</button>
								<a
									href="/dashboard/admin/users"
									class="px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
								>
									Limpiar
								</a>
							</div>
						</div>
						<!-- Mantener búsqueda -->
						<input type="hidden" name="search" value={data.search} />
					</form>
				{/if}
			</div>

			<!-- Users Table -->
			<div class="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 overflow-hidden">
				<div class="overflow-x-auto">
					<table class="min-w-full divide-y divide-white/10">
						<thead class="bg-white/5">
							<tr>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
									Usuario
								</th>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
									Rol
								</th>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
									Estado
								</th>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
									Fecha de registro
								</th>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
									Acciones
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-white/5">
							{#each data.users as user (user.id)}
								<tr class="hover:bg-white/5 transition-colors">
									<td class="px-6 py-4 whitespace-nowrap">
										<div class="flex items-center">
											<div class="h-10 w-10 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
												{user.name?.charAt(0).toUpperCase() || user.email.charAt(0).toUpperCase()}
											</div>
											<div class="ml-4">
												<div class="text-sm font-medium text-white">
													{user.name || 'Sin nombre'}
												</div>
												<div class="text-sm text-gray-400">
													{user.email}
												</div>
											</div>
										</div>
									</td>
									<td class="px-6 py-4 whitespace-nowrap">
										<form method="POST" action="?/updateUserRole" use:enhance={handleUpdateRole}>
											<input type="hidden" name="userId" value={user.id} />
											<select
												name="newRole"
												value={user.userType}
												on:change={(e) => e.target.form.requestSubmit()}
												class="px-3 py-1 rounded-full text-xs font-medium border {getRoleBadgeClass(user.userType)} bg-transparent focus:ring-2 focus:ring-sky-500 role-select"
											>
												<option value="admin" class="bg-slate-800 text-white">Administrador</option>
												<option value="manager" class="bg-slate-800 text-white">Gestor</option>
												<option value="user" class="bg-slate-800 text-white">Usuario</option>
											</select>
										</form>
									</td>
									<td class="px-6 py-4 whitespace-nowrap">
										<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium {user.isActive ? 'bg-green-500/20 text-green-200' : 'bg-red-500/20 text-red-200'}">
											<span class="w-1.5 h-1.5 mr-1.5 rounded-full {user.isActive ? 'bg-green-400' : 'bg-red-400'}"></span>
											{user.isActive ? 'Activo' : 'Bloqueado'}
										</span>
									</td>
									<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
										{formatDate(user.createdAt)}
									</td>
									<td class="px-6 py-4 whitespace-nowrap text-sm font-medium flex gap-2">
										<!-- Botón Editar -->
										<button
											type="button"
											class="flex items-center justify-center bg-gradient-to-br from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white rounded-lg shadow-md px-3 py-2 transition-all duration-200"
											aria-label="Editar usuario"
											title="Editar usuario"
											on:click={() => {/* Aquí iría la lógica de edición */}}
										>
											<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
												<rect width="24" height="24" rx="7" fill="url(#blue-gradient)" />
												<defs>
													<linearGradient id="blue-gradient" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
														<stop stop-color="#0EA5E9" />
														<stop offset="1" stop-color="#2563EB" />
													</linearGradient>
												</defs>
												<path d="M16.5 7.5L17.5 8.5C18.3284 9.32843 18.3284 10.6716 17.5 11.5L10.5 18.5H7V15L14 8C14.8284 7.17157 16.1716 7.17157 17 8C17.8284 8.82843 17.8284 10.1716 17 11L10 18H7V15L14 8Z" fill="white" />
											</svg>
											<span class="ml-1">Editar</span>
										</button>
										<!-- Botón Bloquear/Activar -->
										<button
											type="button"
											on:click={() => confirmToggleStatus(user.id, user.name || user.email, user.isActive)}
											class="flex items-center justify-center bg-white border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-lg shadow-md px-3 py-2 transition-all duration-200"
											aria-label={user.isActive ? 'Bloquear usuario' : 'Activar usuario'}
											title={user.isActive ? 'Bloquear usuario' : 'Activar usuario'}
										>
											<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
												<circle cx="12" cy="12" r="10" stroke="red" stroke-width="2" fill="none" />
												<path d="M8 16C8 13.7909 9.79086 12 12 12C14.2091 12 16 13.7909 16 16" stroke="black" stroke-width="2" stroke-linecap="round" />
												<circle cx="12" cy="10" r="3" stroke="black" stroke-width="2" />
												<line x1="5" y1="5" x2="19" y2="19" stroke="red" stroke-width="2" />
											</svg>
											<span class="ml-1">{user.isActive ? 'Bloquear' : 'Activar'}</span>
										</button>
									</td>
								</tr>
							{:else}
								<tr>
									<td colspan="5" class="px-6 py-8 text-center text-gray-400">
										<div class="flex flex-col items-center">
											<svg class="h-12 w-12 text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
											</svg>
											<p class="text-lg">No hay usuarios disponibles</p>
											<p class="text-sm">Crea el primer usuario o ajusta los filtros de búsqueda</p>
										</div>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	</section>
</div>

<!-- Modal de Crear Usuario -->
{#if showCreateModal}
	<div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
		<div class="bg-slate-800 rounded-2xl p-8 w-full max-w-md border border-white/10">
			<div class="flex items-center justify-between mb-6">
				<h3 class="text-xl font-bold text-white">Crear Nuevo Usuario</h3>
				<button
					on:click={() => showCreateModal = false}
					class="text-gray-400 hover:text-white transition-colors"
				>
					<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
					</svg>
				</button>
			</div>

			{#if $page.form?.error}
				<div class="mb-4 bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg">
					{$page.form.error}
				</div>
			{/if}

			<form method="POST" action="?/createUser" use:enhance={handleCreateUser}>
				<div class="space-y-4">
					<!-- Nombre -->
					<div>
						<label for="name" class="block text-sm font-medium text-gray-200 mb-2">
							Nombre completo
						</label>
						<input
							id="name"
							name="name"
							type="text"
							required
							bind:value={formData.name}
							class="block w-full px-3 py-3 border-0 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:bg-white/10 transition-all duration-200"
							placeholder="Juan Pérez"
						/>
					</div>

					<!-- Email -->
					<div>
						<label for="email" class="block text-sm font-medium text-gray-200 mb-2">
							Correo electrónico
						</label>
						<input
							id="email"
							name="email"
							type="email"
							required
							bind:value={formData.email}
							class="block w-full px-3 py-3 border-0 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:bg-white/10 transition-all duration-200"
							placeholder="juan@empresa.com"
						/>
					</div>

					<!-- Contraseña -->
					<div>
						<label for="password" class="block text-sm font-medium text-gray-200 mb-2">
							Contraseña
						</label>
						<input
							id="password"
							name="password"
							type="password"
							required
							bind:value={formData.password}
							class="block w-full px-3 py-3 border-0 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:bg-white/10 transition-all duration-200"
							placeholder="••••••••"
						/>
					</div>

					<!-- Rol -->
					<div>
						<label for="userType" class="block text-sm font-medium text-gray-200 mb-2">
							Rol
						</label>
						<select
							id="userType"
							name="userType"
							required
							bind:value={formData.userType}
							class="block w-full px-3 py-3 border-0 rounded-lg bg-white/5 text-white focus:ring-2 focus:ring-sky-500 focus:bg-white/10 transition-all duration-200 form-select"
						>
							<option value="user" class="bg-slate-800 text-white">Usuario</option>
							<option value="manager" class="bg-slate-800 text-white">Gestor</option>
							<option value="admin" class="bg-slate-800 text-white">Administrador</option>
						</select>
					</div>
				</div>

				<div class="flex justify-end space-x-3 mt-8">
					<button
						type="button"
						on:click={() => showCreateModal = false}
						class="px-4 py-2 text-gray-400 hover:text-white transition-colors"
					>
						Cancelar
					</button>
					<button
						type="submit"
						disabled={loading}
						class="bg-gradient-to-r from-sky-500 to-emerald-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-sky-600 hover:to-emerald-600 transition-all duration-200 disabled:opacity-50"
					>
						{loading ? 'Creando...' : 'Crear Usuario'}
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

<!-- Modal de Confirmación -->
<ConfirmModal
	bind:show={confirmModal.show}
	title={confirmModal.title}
	message={confirmModal.message}
	type={confirmModal.type}
	onConfirm={confirmModal.onConfirm}
/>