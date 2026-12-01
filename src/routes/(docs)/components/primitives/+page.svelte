<script lang="ts">
	import DocsPage from '../../../_demo/DocsPage.svelte';
	import DemoSection from '../../../_demo/DemoSection.svelte';
	import Specimens from '../../../_demo/Specimens.svelte';
	import Specimen from '../../../_demo/Specimen.svelte';
	import Icon from '../../../_demo/Icon.svelte';
	import Button from '$lib/components/Button/Button.svelte';
	import Badge from '$lib/components/Badge/Badge.svelte';
	import Tag from '$lib/components/Tag/Tag.svelte';
	import Avatar from '$lib/components/Avatar/Avatar.svelte';
	import Separator from '$lib/components/Separator/Separator.svelte';
	import TextReveal from '$lib/components/TextReveal/TextReveal.svelte';

	let loading = $state(false);
	function fakeSave() {
		loading = true;
		setTimeout(() => (loading = false), 1500);
	}

	let spirits = $state(['Gin', 'Rum', 'Mezcal', 'Whisky']);
	let reveal = $state<ReturnType<typeof TextReveal>>();
</script>

<DocsPage
	eyebrow="Komponenten"
	title="Basis"
	lead="Die kleinsten Bausteine. Varianten sind semantisch (primary, danger), einzelne Tokens lassen sich per Prop überschreiben (color, radius)."
	sections={[
		{ id: 'button', label: 'Button' },
		{ id: 'badge', label: 'Badge' },
		{ id: 'tag', label: 'Tag' },
		{ id: 'avatar', label: 'Avatar' },
		{ id: 'separator', label: 'Separator' },
		{ id: 'text-reveal', label: 'TextReveal' }
	]}
>
	<DemoSection id="button" title="Button" description="Eine primary-Aktion pro Ansicht. href macht einen Link mit Button-Optik; loading behält die Breite und bleibt fokussierbar.">
		<Specimens>
			<Specimen label="primary"><Button>Schicht speichern</Button></Specimen>
			<Specimen label="secondary"><Button variant="secondary">Person hinzufügen</Button></Specimen>
			<Specimen label="ghost"><Button variant="ghost">Abbrechen</Button></Specimen>
			<Specimen label="danger"><Button variant="danger">Event löschen</Button></Specimen>
			<Specimen label="size sm · md · lg">
				<Button size="sm">Klein</Button>
				<Button size="md">Mittel</Button>
				<Button size="lg">Gross</Button>
			</Specimen>
			<Specimen label="iconLeft / iconRight">
				<Button variant="secondary">
					{#snippet iconLeft()}<Icon name="plus" />{/snippet}
					Neu
				</Button>
				<Button variant="ghost">
					Weiter
					{#snippet iconRight()}<Icon name="arrow" />{/snippet}
				</Button>
			</Specimen>
			<Specimen label="loading (klicken)"><Button {loading} onclick={fakeSave}>Speichern</Button></Specimen>
			<Specimen label="loading secondary"><Button variant="secondary" loading>Exportieren</Button></Specimen>
			<Specimen label="disabled"><Button disabled>Deaktiviert</Button></Specimen>
			<Specimen label="href"><Button variant="secondary" href="/foundations/colors">Farben ansehen</Button></Specimen>
			<Specimen label="href + disabled"><Button variant="ghost" href="/foundations/colors" disabled>Gesperrt</Button></Specimen>
			<Specimen label="radius / color override">
				<Button variant="secondary" radius="var(--radius-pill)">Pille</Button>
				<Button color="var(--status-success-fg)">Bestätigen</Button>
			</Specimen>
			<Specimen label="fullWidth" wide stretch><Button fullWidth size="lg">Lohnlauf freigeben</Button></Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="badge" title="Badge" description="Status auf einen Blick. dot für laufende Zustände, outline in dichten Tabellen.">
		<Specimens>
			<Specimen label="soft (default)">
				<Badge tone="neutral">Entwurf</Badge>
				<Badge tone="success" dot>Bestätigt</Badge>
				<Badge tone="warning">Ausstehend</Badge>
				<Badge tone="danger">Abgesagt</Badge>
				<Badge tone="info">Anfrage</Badge>
			</Specimen>
			<Specimen label="outline">
				<Badge tone="neutral" variant="outline">Entwurf</Badge>
				<Badge tone="success" variant="outline">Bestätigt</Badge>
				<Badge tone="warning" variant="outline">Ausstehend</Badge>
				<Badge tone="danger" variant="outline" dot>Abgesagt</Badge>
			</Specimen>
			<Specimen label="solid">
				<Badge tone="solid">VIP</Badge>
				<Badge tone="success" variant="solid">Bezahlt</Badge>
				<Badge tone="danger" variant="solid">Fehlt</Badge>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="tag" title="Tag" description="Wie Badge, aber als Inhalt: Kategorien, gewählte Werte. Mit onremove entfernbar.">
		<Specimens>
			<Specimen label="tones">
				<Tag tone="neutral">Cocktails</Tag>
				<Tag tone="success" dot>Bestätigt</Tag>
				<Tag tone="info" variant="outline">Catering</Tag>
				<Tag tone="solid">VIP</Tag>
			</Specimen>
			<Specimen label="removable">
				{#each spirits as s (s)}
					<Tag onremove={() => (spirits = spirits.filter((x) => x !== s))}>{s}</Tag>
				{:else}
					<Button size="sm" variant="ghost" onclick={() => (spirits = ['Gin', 'Rum', 'Mezcal', 'Whisky'])}>Zurücksetzen</Button>
				{/each}
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="avatar" title="Avatar" description="Initialen aus dem Namen; mit src ein Bild, das bei Fehler auf Initialen zurückfällt.">
		<Specimens>
			<Specimen label="rounded · 28 / 36 / 48">
				<Avatar name="Marco Keller" size={28} />
				<Avatar name="Lena Brunner" />
				<Avatar name="Sara Huber" size={48} />
			</Specimen>
			<Specimen label="circle">
				<Avatar name="Lena Brunner" shape="circle" size={28} />
				<Avatar name="The Crown Bar" shape="circle" />
				<Avatar name="Nico Frei" shape="circle" size={48} />
			</Specimen>
			<Specimen label="Bild fehlt → Initialen">
				<Avatar name="Jonas Keller" src="/does-not-exist.png" size={48} />
			</Specimen>
			<Specimen label="Gruppe">
				<div class="avatar-stack">
					{#each ['Lea Meier', 'Jonas Keller', 'Sara Brunner', 'Nico Frei'] as n (n)}
						<Avatar name={n} shape="circle" size={32} />
					{/each}
				</div>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="separator" title="Separator">
		<Specimens>
			<Specimen label="horizontal" stretch><Separator /></Specimen>
			<Specimen label="vertical">
				<span class="sep-text">Bar</span>
				<Separator orientation="vertical" />
				<span class="sep-text">Service</span>
				<Separator orientation="vertical" />
				<span class="sep-text">Catering</span>
			</Specimen>
		</Specimens>
	</DemoSection>

	<DemoSection id="text-reveal" title="TextReveal" description="Gestaffelte Titel-Einblendung, 660ms total. Nur für wirklich neue Inhalte, nicht für alles, was beim Laden schon da ist.">
		<Specimens>
			<Specimen wide stretch>
				<TextReveal bind:this={reveal} as="p" text="Hochzeit am See" class="crown-display" style="font-size: var(--size-display-lg)" />
				<div><Button size="sm" variant="secondary" onclick={() => reveal?.replay()}>Nochmals abspielen</Button></div>
			</Specimen>
		</Specimens>
	</DemoSection>
</DocsPage>

<style>
	.avatar-stack {
		display: flex;

		& > :global(*:not(:first-child)) {
			margin-left: -8px;
			box-shadow: 0 0 0 2px var(--surface-card);
		}
	}

	.sep-text {
		font-size: var(--size-sm);
		height: 24px;
		line-height: 24px;
	}
</style>
