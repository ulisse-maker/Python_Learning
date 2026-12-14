# Python_Learning

Eine App, um Python (und den Umgang mit KI beim Programmieren) zu lernen.

## Ordnerstruktur

```
Python_Learning/
├── README.md            Diese Übersicht
├── .gitignore           Dateien, die Git ignorieren soll
├── codenext/            CodeNext – Prototyp der Lernplattform
│   ├── index.html       Aufbau der Seite (HTML)
│   ├── css/
│   │   └── style.css    Aussehen: Farben, Abstände, Layout
│   └── js/
│       └── skript.js    Logik: Lektionen, Übungen, Speichern
└── docs/
    └── SIMPLE_Prompt    Prompt-Vorlage für die spätere MVP-Version
```

## CodeNext starten

Keine Installation nötig: `codenext/index.html` im Browser öffnen (Doppelklick).
Der Fortschritt wird nur im eigenen Browser gespeichert (localStorage).

## Wo ändere ich was?

| Ich will …                        | Datei                     | Stelle                                        |
| --------------------------------- | ------------------------- | --------------------------------------------- |
| Farben ändern                     | `codenext/css/style.css`  | ganz oben, Block `:root`                      |
| Texte auf der Seite ändern        | `codenext/index.html`     | `<section data-view="home">` usw.             |
| Lektionen oder Übungen ergänzen   | `codenext/js/skript.js`   | Liste `const lessons = [...]`                 |
| KI-Challenges ändern              | `codenext/js/skript.js`   | Liste `const ai = [...]`                      |
| Verhalten von Buttons ändern      | `codenext/js/skript.js`   | Zeilen mit `.onclick = ...`                   |

**Wichtig:**
- Im HTML steht kein CSS. Alle Styles sind in `style.css`, das HTML benutzt nur Klassen (z. B. `mt-12` = Abstand oben 12px).
- In `style.css` die Reihenfolge der Regeln möglichst nicht umstellen: Bei gleich starken Selektoren gewinnt die spätere Regel.
- IDs wie `id="cn2editor"` werden in `skript.js` verwendet. Wer sie umbenennt, muss beide Dateien anpassen.
- Der Speicher-Schlüssel `codenext-standalone-v1` sollte gleich bleiben, sonst geht gespeicherter Fortschritt verloren.
