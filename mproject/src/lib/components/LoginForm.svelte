<script lang="ts">
	import { page } from '$app/stores';
	
	let loading = false;
	let showPassword = false;
	
	// Estado de validación
	let emailError = '';
	let passwordError = '';
	
	function validateEmail(email: string) {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!email) {
			emailError = 'El email es requerido';
			return false;
		}
		if (!emailRegex.test(email)) {
			emailError = 'Ingresa un email válido';
			return false;
		}
		emailError = '';
		return true;
	}
	
	function validatePassword(password: string) {
		if (!password) {
			passwordError = 'La contraseña es requerida';
			return false;
		}
		if (password.length < 6) {
			passwordError = 'La contraseña debe tener al menos 6 caracteres';
			return false;
		}
		passwordError = '';
		return true;
	}
	
	function handleSubmit() {
		return async ({ result }: any) => {
			loading = false;
			if (result.type === 'failure') {
				// Manejar errores del servidor
			}
		};
	}
</script>

<div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-sky-900 to-emerald-900 px-4 sm:px-6 lg:px-8">
	<div class="max-w-md w-full space-y-8">
		<!-- Logo y título -->
		<div class="text-center">
			<div class="mx-auto h-16 w-16 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
				<svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
				</svg>
			</div>
			<h2 class="text-3xl font-bold text-white">MILLARSTIC</h2>
			<p class="mt-2 text-gray-300">Portal de Acceso TIC</p>
		</div>

		<!-- Formulario de login -->
		<div class="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
			{#if $page.form?.error}
				<div class="mb-4 bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg">
					{$page.form.error}
				</div>
			{/if}

			<form method="POST" action="?/login">
				<div class="space-y-6">
					<!-- Email -->
					<div>
						<label for="email" class="block text-sm font-medium text-gray-200 mb-2">
							Correo electrónico
						</label>
						<div class="relative">
							<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
								<svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
								</svg>
							</div>
							<input
								id="email"
								name="email"
								type="email"
								autocomplete="email"
								required
								class="block w-full pl-10 pr-3 py-3 border-0 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:bg-white/10 transition-all duration-200"
								placeholder="tu@email.com"
								on:blur={(e) => validateEmail(e.target.value)}
							/>
						</div>
						{#if emailError}
							<p class="mt-1 text-sm text-red-400">{emailError}</p>
						{/if}
					</div>

					<!-- Contraseña -->
					<div>
						<label for="password" class="block text-sm font-medium text-gray-200 mb-2">
							Contraseña
						</label>
						<div class="relative">
							<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
								<svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
								</svg>
							</div>
							<input
								id="password"
								name="password"
								type={showPassword ? 'text' : 'password'}
								autocomplete="current-password"
								required
								class="block w-full pl-10 pr-12 py-3 border-0 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:bg-white/10 transition-all duration-200"
								placeholder="Tu contraseña"
								on:blur={(e) => validatePassword(e.target.value)}
							/>
							<button
								type="button"
								class="absolute inset-y-0 right-0 pr-3 flex items-center"
								on:click={() => showPassword = !showPassword}
							>
								{#if showPassword}
									<svg class="h-5 w-5 text-gray-400 hover:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L8.464 8.464a9.97 9.97 0 00-1.563 3.029M9.878 9.878l.464.464a3 3 0 104.243 4.243l.464.464m-2.464-2.464l-.464-.464M15.586 15.586l.464.464" />
									</svg>
								{:else}
									<svg class="h-5 w-5 text-gray-400 hover:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
									</svg>
								{/if}
							</button>
						</div>
						{#if passwordError}
							<p class="mt-1 text-sm text-red-400">{passwordError}</p>
						{/if}
					</div>

					<!-- Recordarme -->
					<div class="flex items-center justify-between">
						<div class="flex items-center">
							<input
								id="remember-me"
								name="remember-me"
								type="checkbox"
								class="h-4 w-4 text-sky-600 focus:ring-sky-500 border-gray-600 rounded bg-white/5"
							/>
							<label for="remember-me" class="ml-2 block text-sm text-gray-300">
								Recordarme
							</label>
						</div>

						<div class="text-sm">
							<a href="/forgot-password" class="text-sky-400 hover:text-sky-300 transition-colors">
								¿Olvidaste tu contraseña?
							</a>
						</div>
					</div>

					<!-- Botón de submit -->
					<div>
						<button
							type="submit"
							disabled={loading}
							class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02]"
						>
							{#if loading}
								<svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
									<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
									<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
								</svg>
								Iniciando sesión...
							{:else}
								Iniciar sesión
							{/if}
						</button>
					</div>
				</div>
			</form>

			<!-- Enlaces adicionales -->
			<div class="mt-6 text-center">
				<p class="text-gray-400">
					¿No tienes una cuenta?
					<a href="/register" class="text-sky-400 hover:text-sky-300 font-medium transition-colors">
						Regístrate aquí
					</a>
				</p>
			</div>
		</div>

		<!-- Footer -->
		<div class="text-center">
			<p class="text-xs text-gray-500">
				© 2025 MILLARSTIC. Tecnología de Información y Comunicación.
			</p>
		</div>
	</div>
</div>
