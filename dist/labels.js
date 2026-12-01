/**
 * Default accessible names and built-in copy for Crown components.
 *
 * Crown apps are German-first (de-CH), so every string a component renders on
 * its own — screen-reader labels, placeholders, empty states — defaults to Swiss
 * Standard German. Each one is also exposed as a prop on its component, so an
 * app can override a single string without touching the rest.
 */
export const labels = {
    close: 'Schliessen',
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
    confirmFailed: 'Das hat nicht geklappt. Bitte nochmals versuchen.',
    undo: 'Rückgängig',
    remove: 'Entfernen',
    clearSelection: 'Auswahl löschen',
    showOptions: 'Optionen anzeigen',
    options: 'Optionen',
    search: 'Suchen…',
    noResults: 'Keine Treffer',
    addTag: 'Hinzufügen…',
    createTag: (value) => `«${value}» hinzufügen`,
    showSuggestions: 'Vorschläge anzeigen',
    suggestions: 'Vorschläge',
    openCalendar: 'Kalender öffnen',
    openTimeList: 'Uhrzeiten anzeigen',
    timeOptions: 'Uhrzeiten',
    loading: 'Wird geladen',
    notifications: 'Benachrichtigungen',
    previousPage: 'Vorherige Seite',
    nextPage: 'Nächste Seite',
    pagination: 'Seitennavigation',
    page: (page) => `Seite ${page}`,
    openMenu: 'Menü öffnen',
    navigation: 'Navigation',
    skipToContent: 'Zum Inhalt springen',
    pageOf: (page, count) => `Seite ${page} von ${count}`,
    date: 'Datum',
    time: 'Uhrzeit',
    rangeStart: 'Von',
    rangeEnd: 'Bis',
    numberUnreadable: 'Keine gültige Zahl — z. B. 1250.50 oder 1’250,50.',
    numberBelowMin: (min) => `Mindestens ${min}.`,
    numberAboveMax: (max) => `Höchstens ${max}.`
};
