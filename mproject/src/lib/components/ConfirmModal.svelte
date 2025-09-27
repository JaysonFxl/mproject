<script lang="ts">
	export let show: boolean = false;
	export let title: string = '';
	export let message: string = '';
	export let confirmText: string = 'Confirmar';
	export let cancelText: string = 'Cancelar';
	export let type: 'warning' | 'danger' | 'info' = 'warning';
	export let onConfirm: () => void = () => {};
	export let onCancel: () => void = () => {};

	function handleConfirm() {
		onConfirm();
		show = false;
	}

	function handleCancel() {
		onCancel();
		show = false;
	}

	function getTypeClasses() {
		switch (type) {
			case 'danger':
				return {
					icon: 'text-red-400',
					button: 'bg-red-600 hover:bg-red-700'
				};
			case 'warning':
				return {
					icon: 'text-yellow-400',
					button: 'bg-yellow-600 hover:bg-yellow-700'
				};
			case 'info':
				return {
					icon: 'text-blue-400',
					button: 'bg-blue-600 hover:bg-blue-700'
				};
			default:
				return {
					icon: 'text-yellow-400',
					button: 'bg-yellow-600 hover:bg-yellow-700'
				};
		}
	}

	$: typeClasses = getTypeClasses();
</script>

{#if show}
	<div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
		<div class="bg-slate-800 rounded-2xl p-6 w-full max-w-md border border-white/10">
			<div class="flex items-center mb-4">
				<div class="flex-shrink-0">
					{#if type === 'danger'}
						<svg class="h-6 w-6 {typeClasses.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
						</svg>
					{:else if type === 'warning'}
						<svg class="h-6 w-6 {typeClasses.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
						</svg>
					{:else}
						<svg class="h-6 w-6 {typeClasses.icon}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					{/if}
				</div>
				<div class="ml-3">
					<h3 class="text-lg font-medium text-white">{title}</h3>
				</div>
			</div>
			
			<p class="text-gray-300 mb-6">{message}</p>
			
			<div class="flex justify-end space-x-3">
				<button
					type="button"
					on:click={handleCancel}
					class="px-4 py-2 text-gray-400 hover:text-white transition-colors"
				>
					{cancelText}
				</button>
				<button
					type="button"
					on:click={handleConfirm}
					class="{typeClasses.button} text-white px-4 py-2 rounded-lg font-medium transition-colors"
				>
					{confirmText}
				</button>
			</div>
		</div>
	</div>
{/if}