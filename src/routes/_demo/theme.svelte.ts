/**
 * Demo-site theme. One source of truth for every page: the choice is stored in
 * localStorage and applied as `data-theme` on <html>. `src/app.html` applies the
 * stored (or system) theme before first paint, so there is no light flash.
 */
type Theme = 'light' | 'dark';

const KEY = 'crown-demo-theme';

class ThemeState {
	current = $state<Theme>('light');

	/** Read what app.html already applied. Call once on mount. */
	sync() {
		this.current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
	}

	set(next: Theme) {
		this.current = next;
		document.documentElement.dataset.theme = next;
		try {
			localStorage.setItem(KEY, next);
		} catch {
			/* private mode — theme still applies for this visit */
		}
	}

	toggle() {
		this.set(this.current === 'dark' ? 'light' : 'dark');
	}
}

export const theme = new ThemeState();
