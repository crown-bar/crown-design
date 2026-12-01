import { initialStaff, type Person } from '../_staff.js';

export type PayStatus = 'Bezahlt' | 'Offen' | 'Fehlt';

export interface PayEntry {
	personId: string;
	/** null while the timesheet is missing. */
	hours: number | null;
	status: PayStatus;
}

const initialRun: PayEntry[] = [
	{ personId: 'p1', hours: 42.5, status: 'Offen' },
	{ personId: 'p2', hours: 18, status: 'Offen' },
	{ personId: 'p3', hours: null, status: 'Fehlt' },
	{ personId: 'p4', hours: 12, status: 'Offen' },
	{ personId: 'p5', hours: 26.5, status: 'Offen' },
	{ personId: 'p6', hours: 64, status: 'Offen' },
	{ personId: 'p7', hours: 22.75, status: 'Offen' },
	{ personId: 'p8', hours: null, status: 'Fehlt' },
	{ personId: 'p9', hours: 30, status: 'Offen' },
	{ personId: 'p10', hours: 48.25, status: 'Offen' },
	{ personId: 'p11', hours: null, status: 'Fehlt' }
];

/** Demo state for «Crown Lohn», kept in memory for the visit. */
class LohnStore {
	staff = $state<Person[]>(structuredClone(initialStaff));
	run = $state<PayEntry[]>(structuredClone(initialRun));

	person(id: string) {
		return this.staff.find((p) => p.id === id);
	}

	pay(entry: PayEntry) {
		const p = this.person(entry.personId);
		return p && entry.hours !== null ? entry.hours * p.rate : 0;
	}

	get open() {
		return this.run.filter((e) => e.status !== 'Bezahlt').length;
	}

	get missing() {
		return this.run.filter((e) => e.status === 'Fehlt');
	}

	get total() {
		return this.run.reduce((s, e) => s + this.pay(e), 0);
	}

	get totalHours() {
		return this.run.reduce((s, e) => s + (e.hours ?? 0), 0);
	}

	markPaid(ids: string[]) {
		for (const e of this.run) if (ids.includes(e.personId) && e.status === 'Offen') e.status = 'Bezahlt';
	}

	setHours(id: string, hours: number | null) {
		const e = this.run.find((x) => x.personId === id);
		if (!e) return;
		e.hours = hours;
		if (hours !== null && e.status === 'Fehlt') e.status = 'Offen';
	}

	/** Removes the entry and returns a function that puts it back. */
	remove(id: string) {
		const i = this.run.findIndex((e) => e.personId === id);
		if (i < 0) return () => {};
		const [removed] = this.run.splice(i, 1);
		return () => this.run.splice(i, 0, removed);
	}

	addPerson(person: Omit<Person, 'id'>) {
		const id = `p${this.staff.length + 1}-${Date.now().toString(36)}`;
		this.staff.push({ ...person, id });
		this.run.push({ personId: id, hours: null, status: 'Fehlt' });
		return id;
	}
}

export const lohn = new LohnStore();

export const pastRuns = [
	{ month: 'Oktober 2026', people: 11, hours: 498.5, total: 14_231.25, paidOn: '25.10.2026' },
	{ month: 'September 2026', people: 12, hours: 552, total: 15_804.0, paidOn: '25.09.2026' },
	{ month: 'August 2026', people: 12, hours: 611.75, total: 17_390.5, paidOn: '25.08.2026' },
	{ month: 'Juli 2026', people: 10, hours: 540.25, total: 15_120.75, paidOn: '24.07.2026' }
];
