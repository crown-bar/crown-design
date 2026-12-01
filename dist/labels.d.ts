/**
 * Default accessible names and built-in copy for Crown components.
 *
 * Crown apps are German-first (de-CH), so every string a component renders on
 * its own — screen-reader labels, placeholders, empty states — defaults to Swiss
 * Standard German. Each one is also exposed as a prop on its component, so an
 * app can override a single string without touching the rest.
 */
export declare const labels: {
    readonly close: "Schliessen";
    readonly cancel: "Abbrechen";
    readonly confirm: "Bestätigen";
    readonly confirmFailed: "Das hat nicht geklappt. Bitte nochmals versuchen.";
    readonly undo: "Rückgängig";
    readonly remove: "Entfernen";
    readonly clearSelection: "Auswahl löschen";
    readonly showOptions: "Optionen anzeigen";
    readonly options: "Optionen";
    readonly search: "Suchen…";
    readonly noResults: "Keine Treffer";
    readonly addTag: "Hinzufügen…";
    readonly createTag: (value: string) => string;
    readonly showSuggestions: "Vorschläge anzeigen";
    readonly suggestions: "Vorschläge";
    readonly openCalendar: "Kalender öffnen";
    readonly openTimeList: "Uhrzeiten anzeigen";
    readonly timeOptions: "Uhrzeiten";
    readonly loading: "Wird geladen";
    readonly notifications: "Benachrichtigungen";
    readonly previousPage: "Vorherige Seite";
    readonly nextPage: "Nächste Seite";
    readonly pagination: "Seitennavigation";
    readonly page: (page: number) => string;
    readonly openMenu: "Menü öffnen";
    readonly navigation: "Navigation";
    readonly skipToContent: "Zum Inhalt springen";
    readonly pageOf: (page: number, count: number) => string;
    readonly date: "Datum";
    readonly time: "Uhrzeit";
    readonly rangeStart: "Von";
    readonly rangeEnd: "Bis";
    readonly numberUnreadable: "Keine gültige Zahl — z. B. 1250.50 oder 1’250,50.";
    readonly numberBelowMin: (min: string) => string;
    readonly numberAboveMax: (max: string) => string;
};
