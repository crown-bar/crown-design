<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import Specimens from '../../../_demo/Specimens.svelte';
	import Specimen from '../../../_demo/Specimen.svelte';
	import Icon from '../../../_demo/Icon.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import Alert from '$lib/components/Alert/Alert.svelte';
	import Toast from '$lib/components/Toast/Toast.svelte';
	import { toast } from '$lib/components/Toaster/index.js';
	import Spinner from '$lib/components/Spinner/Spinner.svelte';
	import Progress from '$lib/components/Progress/Progress.svelte';
	import Skeleton from '$lib/components/Skeleton/Skeleton.svelte';
	import Avatar from '$lib/components/Avatar/Avatar.svelte';
	import { onMount } from 'svelte';

	let showDanger = $state(true);
	let loaded = $state(false);
	let upload = $state(0);
	let uploading = $state(false);

	function startUpload() {
		uploading = true;
		upload = 0;
		const timer = setInterval(() => {
			upload = Math.min(100, upload + 7 + Math.random() * 12);
			if (upload >= 100) {
				clearInterval(timer);
				uploading = false;
				toast({ tone: 'success', title: 'Stundenzettel hochgeladen', description: '12 Einträge für November übernommen.' });
			}
		}, 220);
	}

	function reload() {
		loaded = false;
		setTimeout(() => (loaded = true), 1400);
	}
	onMount(reload);
</script>

<DocsPage
	eyebrow="Komponenten"
	title="Feedback"
	lead="Alerts für Zustände, die bleiben. Toasts für Bestätigungen, die vorbeigehen. Ladeanzeigen nur, wenn es wirklich dauert."
	sections={[
		{ id: 'alert', label: 'Alert' },
		{ id: 'toast', label: 'Toast' },
		{ id: 'progress', label: 'Progress' },
		{ id: 'spinner', label: 'Spinner' },
		{ id: 'skeleton', label: 'Skeleton' }
	]}
>
	<DemoSection id="alert" title="Alert" description="Im Seitenfluss, für Zustände, die so bleiben, bis jemand etwas tut.">
		<div class="stack">
			<Alert tone="warning" title="2 Schichten unbesetzt">
				{#snippet icon()}<Icon name="alert" />{/snippet}
				Samstag 22:00 — Bar und Service noch nicht besetzt.
			</Alert>
			{#if showDanger}
				<Alert tone="danger" title="Lohnexport fehlgeschlagen" onclose={() => (showDanger = false)}>
					Die Bank hat drei Datensätze abgelehnt.
				</Alert>
			{:else}
				<div><Button size="sm" variant="ghost" onclick={() => (showDanger = true)}>Alert wieder zeigen</Button></div>
			{/if}
			<Alert tone="success" title="Dienstplan veröffentlicht">
				{#snippet icon()}<Icon name="check" />{/snippet}
				{#snippet action()}<Button variant="secondary" size="sm">Dienstplan ansehen</Button>{/snippet}
				12 Personen per E-Mail benachrichtigt.
			</Alert>
			<Alert tone="info" title="Neue Lohnperiode">Ab 1. Dezember gilt der neue Mindestlohn von CHF 25.35.</Alert>
			<Alert tone="neutral">Änderungen werden automatisch gespeichert.</Alert>
		</div>
	</DemoSection>

	<DemoSection id="toast" title="Toast" description="toast() von überall aufrufen; ein <Toaster /> pro App. Mit action wird die Dauer 10s, Fehler werden assertiv angesagt.">
		<Specimens min="220px">
			<Specimen label="success">
				<Button variant="secondary" onclick={() => toast({ tone: 'success', title: 'Dienstplan veröffentlicht', description: '12 Personen per E-Mail benachrichtigt.' })}>Erfolg</Button>
			</Specimen>
			<Specimen label="action (Rückgängig)">
				<Button variant="secondary" onclick={() => toast({ tone: 'success', title: 'Schicht gelöscht', description: 'Samstag, 22:00–03:00 · Bar', action: { label: 'Rückgängig', onClick: () => toast('Schicht wiederhergestellt') } })}>Mit Rückgängig</Button>
			</Specimen>
			<Specimen label="danger">
				<Button variant="secondary" onclick={() => toast({ tone: 'danger', title: 'Lohnexport fehlgeschlagen', description: 'Die Bank hat drei Datensätze abgelehnt.' })}>Fehler</Button>
			</Specimen>
			<Specimen label="dismiss()">
				<Button variant="ghost" onclick={() => toast.dismiss()}>Alle schliessen</Button>
			</Specimen>
			<Specimen label="<Toast /> statisch" wide>
				<Toast tone="success" title="Dienstplan veröffentlicht" description="12 Personen per E-Mail benachrichtigt." onclose={() => {}} />
				<Toast tone="danger" title="Export fehlgeschlagen" description="Bitte gleich nochmals versuchen." />
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="progress" title="Progress" description="value={null} zeigt einen unbestimmten Fortschritt.">
		<Specimens min="280px">
			<Specimen label="label + showValue" stretch>
				<Progress value={72} label="Dienstplan besetzt" showValue />
				<Progress value={9200} max={12000} tone="warning" size="sm" label="Budget Catering" showValue />
			</Specimen>
			<Specimen label="tones" stretch>
				<Progress value={100} tone="success" size="sm" />
				<Progress value={64} tone="info" size="sm" />
				<Progress value={18} tone="danger" size="sm" />
			</Specimen>
			<Specimen label="live" stretch>
				<Progress value={upload} label={uploading ? 'Wird hochgeladen…' : 'Stundenzettel November'} showValue />
				<Progress value={uploading && upload < 15 ? null : upload} size="sm" tone="info" label="Unbestimmt, bis die ersten Bytes da sind" />
				<div><Button size="sm" variant="secondary" loading={uploading} onclick={startUpload}>Hochladen</Button></div>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="spinner" title="Spinner">
		<Specimens>
			<Specimen label="default"><Spinner /></Specimen>
			<Specimen label="mit label"><Spinner size={20} label="Dienstplan wird geladen…" /></Specimen>
			<Specimen label="im Button">
				<Button variant="secondary" disabled>
					{#snippet iconLeft()}<Spinner size={14} />{/snippet}
					Wird gespeichert
				</Button>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="skeleton" title="Skeleton" description="Platzhalter in der Form des Inhalts, der gleich kommt.">
		<Specimens>
			<Specimen label="text / circular / rect">
				<Skeleton variant="text" width={120} />
				<Skeleton variant="circular" />
				<Skeleton variant="rectangular" width={120} height={64} />
			</Specimen>
			<Specimen label="pulse / wave / none" stretch>
				<Skeleton variant="text" animation="pulse" />
				<Skeleton variant="text" animation="wave" />
				<Skeleton variant="text" animation="none" />
			</Specimen>
			<Specimen label="Liste, die nachlädt" wide stretch>
				<div class="list">
					{#each ['Lea Meier', 'Jonas Keller', 'Sara Brunner'] as n (n)}
						<div class="list-row">
							{#if loaded}
								<Avatar name={n} shape="circle" />
								<div class="list-text"><strong>{n}</strong><span>Bar · 42.5 h</span></div>
							{:else}
								<Skeleton variant="circular" />
								<div class="list-text"><Skeleton variant="text" width="40%" /><Skeleton variant="text" width="24%" /></div>
							{/if}
						</div>
					{/each}
				</div>
				<div><Button size="sm" variant="ghost" onclick={reload}>Neu laden</Button></div>
			</Specimen>
		</Specimens>
	</DemoSection>
</DocsPage>

<style>
	.stack {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.list {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.list-row {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 36px;
	}

	.list-text {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: var(--space-1);
		font-size: var(--size-sm);

		& span {
			font-size: var(--size-xs);
			color: var(--text-secondary);
		}
	}
</style>
