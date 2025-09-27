<script lang="ts">
	import { goto } from '$app/navigation';
	
	export let data;
	
	let showFilters = false;
	
	function logout() {
		document.cookie = 'session=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		document.cookie = 'user_type=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
		goto('/');
	}
	
	function goToDashboard() {
		goto('/dashboard/manager');
	}
	
	function formatDate(date: Date | string) {
		const d = new Date(date);
		return d.toLocaleDateString('es-ES', {
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>Usuarios - MILLARSTIC</title>
	<style>
		/* Estilos específicos para los selects */
		select option,
		.form-select option {
			background-color: #1e293b !important;
			background: #1e293b !important;
			color: #f1f5f9 !important;
			padding: 0.75rem !important;
			border: none !important;
			font-weight: 500 !important;
		}
		
		select option:hover,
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
		
		select:focus {
			outline: none;
			box-shadow: 0 0 0 2px rgba(14, 165, 233, 0.5);
			border-color: #0ea5e9;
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
						<button class="text-gray-400 hover:text-white transition-colors">Reportes</button>
					</nav>
				</div>
				
				<!-- User menu -->
				<div class="flex items-center space-x-4">
					<div class="text-right hidden sm:block">
						<p class="text-sm font-medium text-white">Gestor</p>
						<p class="text-xs text-gray-400">manager@empresa.com</p>
					</div>
					<div class="relative">
						<button class="h-8 w-8 bg-gradient-to-br from-sky-500 to-emerald-500 rounded flex items-center justify-center text-white text-sm font-bold">
							M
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
							Lista de Usuarios
						</h1>
						<p class="text-gray-400">Consulta la información de usuarios del sistema</p>
					</div>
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
									href="/dashboard/manager/users"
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
									Estado
								</th>
								<th class="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
									Fecha de registro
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
										<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium {user.isActive ? 'bg-green-500/20 text-green-200' : 'bg-red-500/20 text-red-200'}">
											<span class="w-1.5 h-1.5 mr-1.5 rounded-full {user.isActive ? 'bg-green-400' : 'bg-red-400'}"></span>
											{user.isActive ? 'Activo' : 'Bloqueado'}
										</span>
									</td>
									<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
										{formatDate(user.createdAt)}
									</td>
								</tr>
							{:else}
								<tr>
									<td colspan="3" class="px-6 py-8 text-center text-gray-400">
										<div class="flex flex-col items-center">
											<svg class="h-12 w-12 text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
											</svg>
											<p class="text-lg">No hay usuarios disponibles</p>
											<p class="text-sm">Ajusta los filtros de búsqueda</p>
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