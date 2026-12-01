import type { IconName } from './Icon.svelte';

export interface NavLink {
	href: string;
	label: string;
	icon?: IconName;
	/** One line for the overview page. */
	summary?: string;
}

export interface NavSection {
	label?: string;
	items: NavLink[];
}

export const docsNav: NavSection[] = [
	{ items: [{ href: '/', label: 'Übersicht', icon: 'home' }] },
	{
		label: 'Grundlagen',
		items: [
			{ href: '/foundations/colors', label: 'Farben', icon: 'palette', summary: 'Neutrale Skala, Flächen, Text, Status — hell und dunkel.' },
			{ href: '/foundations/typography', label: 'Typografie', icon: 'type', summary: 'Tiempos Fine für Titel, Helvetica Now für alles andere.' },
			{ href: '/foundations/spacing', label: 'Abstände & Form', icon: 'ruler', summary: 'Raster, Radien, Schatten, Höhen und Ebenen.' },
			{ href: '/foundations/motion', label: 'Bewegung', icon: 'motion', summary: 'Kurven und Dauern zum Ausprobieren.' }
		]
	},
	{
		label: 'Komponenten',
		items: [
			{ href: '/components/primitives', label: 'Basis', icon: 'box', summary: 'Button, Badge, Tag, Avatar, Separator, TextReveal.' },
			{ href: '/components/forms', label: 'Formulare', icon: 'form', summary: 'Eingaben, Auswahl, FormField und Validierung.' },
			{ href: '/components/date-time', label: 'Datum & Zeit', icon: 'calendar', summary: 'Kalender, Felder und Picker im Schweizer Format.' },
			{ href: '/components/feedback', label: 'Feedback', icon: 'bell', summary: 'Alert, Toast, Progress, Spinner, Skeleton.' },
			{ href: '/components/overlays', label: 'Overlays', icon: 'layers', summary: 'Dialog, ConfirmDialog, Sheet, Popover, Tooltip, Menu.' },
			{ href: '/components/navigation', label: 'Navigation', icon: 'compass', summary: 'Tabs, Pagination und die App-Shell.' },
			{ href: '/components/layout', label: 'Layout', icon: 'layout', summary: 'Card, SplitPanel, Accordion, EmptyState.' },
			{ href: '/components/table', label: 'Tabelle', icon: 'table', summary: 'Sortieren, Auswahl, Summen, Stapeln auf dem Handy.' }
		]
	},
	{
		label: 'Beispiel-Apps',
		items: [
			{ href: '/examples/lohn', label: 'Crown Lohn', icon: 'wallet', summary: 'Lohnlauf, Mitarbeitende, Erfassungsformular.' },
			{ href: '/examples/events', label: 'Crown Events', icon: 'glass', summary: 'Events, Schichtplanung und Kalender.' }
		]
	},
	{
		label: 'Motion-Lab',
		items: [
			{ href: '/lab/overlays', label: 'Overlays', icon: 'flask' },
			{ href: '/lab/forms', label: 'Formulare', icon: 'flask' },
			{ href: '/lab/datetime', label: 'Datum & Zeit', icon: 'flask' },
			{ href: '/lab/feedback', label: 'Feedback', icon: 'flask' }
		]
	}
];
