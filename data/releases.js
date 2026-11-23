// Was neu ist, für die Leute, die die App benutzen. Erscheint in der App
// unter "Neu" und auf der Erklärung im Abschnitt "Releases".
//
// Nur, was jemandem etwas bringt. Kein Umbau, keine Fehlerbehebung, die
// niemand bemerkt hat. Kurz, direkt, gern mit einem Augenzwinkern.
// Neuester Eintrag zuoberst. `id` ist der Tag der Veröffentlichung: ändert
// er sich, gilt der Eintrag als ungelesen. `emoji` steht auf der Karte nach
// dem Update und vor dem Titel; ohne Angabe ist es ein Geschenk 🎁.

export const RELEASES = [
  {
    id: '2026-11-23',
    emoji: '📲',
    title: 'High Five überall',
    items: [
      ['📲', 'Push-Links gehen direkt in der installierten App auf. Auf Android sofort, am Computer in Chrome und Edge.'],
      ['🍏', 'iPhone: Links landen immer in Safari, nie in der App. Jetzt merkt Safari das, ein Tipp kopiert das High Five, in der App einfügen, fertig.'],
      ['🔢', 'High Five auf dem falschen Gerät gelandet? Sechs Zeichen Code abtippen, und es zählt trotzdem. Und zwar nur einmal.'],
      ['🔗', 'Mehrere Leute gepusht? Ihr steht schön untereinander, als Kette statt als Knäuel.'],
      ['🎭', 'Frische Decknamen. Grüsse an Käpt\'n Unbekannt.'],
      ['☕', 'Gefällt dir die App? Unten auf der Erklärung kannst du einen Kaffee spendieren.'],
    ],
  },
  {
    id: '2026-11-14',
    emoji: '🙌',
    title: 'High Five',
    items: [
      ['🙌', 'Wer gepusht wird und mitmacht, schickt den Push zurück. Kreis zu, ihr klatscht ab, für heute ist Feierabend.'],
      ['👯', 'Euer Team steht auf der Startseite: mit wem, wie viele High Fives, und wann es wieder Zeit ist. Bummeln wird bemerkt.'],
      ['📅', '«Ihr zusammen: 5 von 6». Gruppendruck, aber die nette Sorte.'],
      ['⏸️', 'Jetzt nicht? Die Einladung wartet auf der Startseite, bis du bereit bist.'],
    ],
  },
]

export const LATEST = RELEASES[0]?.id ?? null

/** Das Emoji eines Releases, mit dem Geschenk als Vorgabe. */
export function releaseEmoji(release) {
  return release?.emoji?.trim() || '🎁'
}
