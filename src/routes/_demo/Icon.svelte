<script lang="ts" module>
	// Line icons for the demo site only (24×24 grid, stroke = currentColor).
	const paths = {
		home: 'M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5',
		palette: 'M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.5-1.5 0-1.2-1-1.6-1-2.7 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.3 17 3 12 3Z M7.5 11.5h.01 M10 7.5h.01 M15 7.5h.01',
		type: 'M4 7V5h16v2 M12 5v14 M9 19h6',
		ruler: 'M3 17 17 3l4 4L7 21Z M7 13l2 2 M10 10l2 2 M13 7l2 2',
		motion: 'M3 12h3l3-8 6 16 3-8h3',
		box: 'M21 8 12 3 3 8v8l9 5 9-5Z M3 8l9 5 9-5 M12 13v8',
		form: 'M4 5h16v4H4Z M4 13h10 M4 17h16 M4 21h7',
		calendar: 'M4 5h16v16H4Z M16 3v4 M8 3v4 M4 10h16',
		bell: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4Z M10 21h4',
		layers: 'M12 3 2 8l10 5 10-5Z M2 13l10 5 10-5',
		compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5Z',
		layout: 'M3 4h18v16H3Z M9 4v16 M9 10h12',
		table: 'M3 5h18v14H3Z M3 10h18 M3 15h18 M9 5v14',
		wallet: 'M3 7h17v13H3Z M3 7l13-4v4 M16 13.5h.01',
		users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M22 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8',
		clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2',
		flask: 'M9 3h6 M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3 M7 15h10',
		sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
		moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z',
		back: 'M19 12H5 M11 18l-6-6 6-6',
		arrow: 'M5 12h14 M13 6l6 6-6 6',
		search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z M20 20l-4-4',
		plus: 'M12 5v14 M5 12h14',
		more: 'M5 12h.01 M12 12h.01 M19 12h.01',
		download: 'M12 4v11 M7 10l5 5 5-5 M5 20h14',
		check: 'M5 12.5 10 17.5 19 7',
		pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
		glass: 'M5 3h14l-7 9Z M12 12v8 M8 21h8',
		edit: 'M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z',
		copy: 'M9 9h12v12H9Z M5 15H3V3h12v2',
		trash: 'M3 6h18 M19 6l-1 14H6L5 6 M9 6V3h6v3',
		alert: 'M12 3 2 20h20Z M12 10v4 M12 17h.01',
		mail: 'M3 5h18v14H3Z M3 6l9 7 9-7',
		phone: 'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z',
		x: 'M6 6l12 12 M18 6 6 18'
	} as const;

	export type IconName = keyof typeof paths;
</script>

<script lang="ts">
	let { name, size = 16 }: { name: IconName; size?: number } = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.75"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	<path d={paths[name]} />
</svg>
