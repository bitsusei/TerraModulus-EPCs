<script lang="ts">
	import RightArrowIcon from '$lib/assets/icons/right-arrow.svelte';
	import capitalize from "lodash/capitalize";

	const formatEpcList = (list: number[]) => list.map(n => (
		`<a href="/epc/${n}" class="hyperlink">EPC ${n}</a>`
	)).join(", ");
	const formatDate = (date: Date) => {
		const formatter = new Intl.NumberFormat(undefined, { minimumIntegerDigits: 2 });
		return `${ date.getUTCFullYear() }-${ formatter.format(date.getUTCMonth() + 1) }-${ formatter.format(date.getUTCDate()) }`;
	};

	let { data } = $props();
	const epc = $derived(data.map[data.epcId[0]].docs[data.epcId[1]]);
	let containerWidth = $state(0);
	// assume findIndex() != -1
	let previousChapter = $derived(Object.keys(data.map).findIndex(i => i === epc.sn.toString()) - 1); // -1 if unavailable
	let nextChapter = $derived(Object.keys(data.map).findIndex(i => i === epc.sn.toString()) + 1); // Object.keys(data.map).length if unavailable
</script>

<div class="h-full w-full [anchor-name:--content-container]" bind:clientWidth={containerWidth}>
	<div class="max-w-3xl mx-auto flex flex-col [&>*]:flex-none">
		<h2 class="text-center text-xl">EPC {epc.sn}:{epc.version.major}-{epc.version.minor}</h2>
		<h1 class="text-center text-3xl mb-3">{ epc.title }</h1>
		<ol class="list-disc my-5">
			<li>Creation Date: { formatDate(epc.created) }</li>
			<li>Status: { capitalize(epc.status) }</li>
			{#if epc.replacement !== undefined}
			<li>Replacement: {@html formatEpcList(epc.replacement) }</li>
			{/if}
		</ol>
		<div id="epc-body" class="mb-4">{@html epc.body }</div>
		{#if containerWidth < 1024}
		<div class="flex mt-4">
			{#if previousChapter !== -1}
			<a href={`/epc/${previousChapter}`} class="grid place-items-center cursor-pointer w-32 h-20 rounded-lg duration-300 hover:bg-theme-nav-button-hover transition-colors" aria-label="previous-chapter" title="Previous chapter">
				<RightArrowIcon class="size-10 fill-current scale-x-[-1]" />
			</a>
			{:else}
			<button class="grid place-items-center w-32 h-20 rounded-lg text-theme-nav-button-disabled" aria-label="previous-chapter" title="Previous chapter">
				<RightArrowIcon class="size-10 fill-current scale-x-[-1]" />
			</button>
			{/if}
			<div class="grow"></div>
			{#if nextChapter !== Object.keys(data.map).length}
			<a href={`/epc/${nextChapter}`} class="grid place-items-center cursor-pointer w-32 h-20 rounded-lg duration-300 hover:bg-theme-nav-button-hover transition-colors" aria-label="next-chapter" title="Next chapter">
				<RightArrowIcon class="size-10 fill-current" />
			</a>
			{:else}
			<button class="grid place-items-center w-32 h-20 rounded-lg text-theme-nav-button-disabled" aria-label="next-chapter" title="Next chapter">
				<RightArrowIcon class="size-10 fill-current" />
			</button>
			{/if}
		</div>
		{/if}
	</div>
	{#if containerWidth >= 1024}
	{#if previousChapter !== -1}
	<a href={`/epc/${previousChapter}`} class="grid place-items-center [position-anchor:--content-container] cursor-pointer w-32 inset-auto left-[anchor(left)] absolute top-0 bottom-0 duration-300 h-full hover:bg-theme-nav-button-hover transition-colors" aria-label="previous-chapter" title="Previous chapter">
		<RightArrowIcon class="size-10 fill-current scale-x-[-1]" />
	</a>
	{:else}
	<button class="grid place-items-center [position-anchor:--content-container] w-32 inset-auto left-[anchor(left)] absolute top-0 bottom-0 h-full text-theme-nav-button-disabled" aria-label="previous-chapter" title="Previous chapter">
		<RightArrowIcon class="size-10 fill-current scale-x-[-1]" />
	</button>
	{/if}
	{#if nextChapter !== Object.keys(data.map).length}
	<a href={`/epc/${nextChapter}`} class="grid place-items-center [position-anchor:--content-container] cursor-pointer w-32 inset-auto right-[anchor(right)] absolute top-0 bottom-0 duration-300 h-full hover:bg-theme-nav-button-hover transition-colors" aria-label="next-chapter" title="Next chapter">
		<RightArrowIcon class="size-10 fill-current" />
	</a>
	{:else}
	<button class="grid place-items-center [position-anchor:--content-container] w-32 inset-auto right-[anchor(right)] absolute top-0 bottom-0 h-full text-theme-nav-button-disabled" aria-label="next-chapter" title="Next chapter">
		<RightArrowIcon class="size-10 fill-current" />
	</button>
	{/if}
	{/if}
</div>
