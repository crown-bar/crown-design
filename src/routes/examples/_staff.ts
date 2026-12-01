/** Demo staff shared by both example apps. All names are invented. */
export type Role = 'Bar' | 'Service' | 'Catering' | 'Leitung';
export type Contract = 'Festanstellung' | 'Stundenlohn' | 'Aushilfe';

export interface Person {
	id: string;
	name: string;
	role: Role;
	contract: Contract;
	/** CHF per hour, gross. */
	rate: number;
	email: string;
	phone: string;
	/** ISO date. */
	since: string;
	active: boolean;
	locations: string[];
}

const p = (
	id: string,
	name: string,
	role: Role,
	contract: Contract,
	rate: number,
	since: string,
	locations: string[],
	active = true
): Person => ({
	id,
	name,
	role,
	contract,
	rate,
	since,
	active,
	locations,
	email: `${name.split(' ')[0].toLowerCase()}@crown.example`,
	phone: `+41 79 ${String(300 + Number(id.slice(1)) * 37).slice(0, 3)} ${String(10 + Number(id.slice(1)) * 7).padStart(2, '0')} ${String(40 + Number(id.slice(1)) * 3).padStart(2, '0')}`
});

export const initialStaff: Person[] = [
	p('p1', 'Lea Meier', 'Bar', 'Festanstellung', 29.5, '2021-03-01', ['Rapperswil']),
	p('p2', 'Jonas Keller', 'Service', 'Stundenlohn', 27, '2023-05-15', ['Rapperswil', 'Zürich']),
	p('p3', 'Sara Brunner', 'Catering', 'Stundenlohn', 29, '2022-09-01', ['Extern']),
	p('p4', 'Nico Frei', 'Bar', 'Aushilfe', 28.5, '2024-06-01', ['Rapperswil']),
	p('p5', 'Mia Huber', 'Service', 'Festanstellung', 27.5, '2020-11-01', ['Rapperswil']),
	p('p6', 'Luca Steiner', 'Leitung', 'Festanstellung', 38, '2019-02-01', ['Rapperswil', 'Zürich', 'Extern']),
	p('p7', 'Elena Graf', 'Bar', 'Stundenlohn', 28, '2023-01-10', ['Zürich']),
	p('p8', 'Noah Baumann', 'Catering', 'Aushilfe', 26, '2025-04-01', ['Extern']),
	p('p9', 'Lara Schmid', 'Service', 'Stundenlohn', 27, '2024-02-15', ['Rapperswil']),
	p('p10', 'David Moser', 'Bar', 'Festanstellung', 31, '2018-08-01', ['Rapperswil']),
	p('p11', 'Alina Wyss', 'Catering', 'Stundenlohn', 28, '2022-04-01', ['Extern', 'Zürich']),
	p('p12', 'Tim Gerber', 'Service', 'Aushilfe', 25.5, '2025-09-01', ['Rapperswil'], false)
];

export const roleOptions: { value: Role; label: string }[] = [
	{ value: 'Bar', label: 'Bar' },
	{ value: 'Service', label: 'Service' },
	{ value: 'Catering', label: 'Catering' },
	{ value: 'Leitung', label: 'Leitung' }
];

export const locationOptions = [
	{ value: 'Rapperswil', label: 'Rapperswil' },
	{ value: 'Zürich', label: 'Zürich' },
	{ value: 'Extern', label: 'Extern' }
];

export const chf = new Intl.NumberFormat('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const hoursFmt = new Intl.NumberFormat('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
