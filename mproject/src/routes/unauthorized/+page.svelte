<script lang="ts">
	import { goto } from '$app/navigation';
	
	function goBack() {
		goto('/');
	}
</script>

<svelte:head>
	<title>Acceso No Autorizado - MILLARSTIC</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 px-4 sm:px-6 lg:px-8">
	<div class="max-w-md w-full text-center">
		<!-- Icon -->
		<div class="mx-auto h-20 w-20 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
			<svg class="h-10 w-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
			</svg>
		</div>

		<!-- Title and Message -->
		<h1 class="text-3xl font-bold text-white mb-4">Acceso No Autorizado</h1>
		<p class="text-gray-300 mb-8">
			No tienes permisos para acceder a esta página. 
			Tu cuenta no tiene los privilegios necesarios para ver este contenido.
		</p>

		<!-- Action Button -->
		<button
			on:click={goBack}
			class="bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
		>
			Volver al Login
		</button>
		
		<!-- Help Text -->
		<p class="mt-6 text-sm text-gray-500">
			Si crees que esto es un error, contacta al administrador del sistema.
		</p>
	</div>
</div>
