# Space Odyssey · Mosaik Edition

Öffne index.html in einem aktuellen Browser. Die Anwendung läuft direkt ohne Installation. Für GitHub Pages genügt diese Datei im Veröffentlichungsordner. Die bestehende Website wird durch lokales Öffnen nicht geändert.

## Erste Reise

1. Drücke bei der Erde Enter. Ziehe am Modell, um die Nachtseite zu untersuchen.
2. Wähle im Reiter Forschung den Mond. Mit WASD oder den Pfeiltasten kannst du den Flug jederzeit übernehmen. Auf dem Touchscreen oder mit der Maus ziehst du vom Startpunkt in die gewünschte Richtung.
3. Öffne am Ziel den Eintrag. Der Reiter Vergleich zeigt die mittleren Radien im gleichen Maßstab.
4. Über M erreichst du die Sternkarte. Dort kannst du auch in den fernen Kosmos springen. L öffnet die Suche im Lexikon. Esc schließt Fenster oder beendet einen Anflug.

Besuche Gateway Alpha für mehr Schub. Erkunde Uranus im Flug, um das Wurmloch freizuschalten. Der Neon-Sektor ist ein fiktiver Spielbereich.

Das Lexikon steht sofort zur Verfügung. Ein Besuch zählt, sobald du den Eintrag vor Ort öffnest. Entdeckungen, richtig beantwortete Fragen und die Freischaltung des Neon-Sektors werden im lokalen Browserspeicher unter odyssey-v2 gespeichert. Bei lokal geöffneten Dateien kann das Verhalten je nach Browser abweichen. Ein Wechsel zu GitHub Pages startet mit einem eigenen Speicherstand.

## Entwicklung

Bearbeite die Dateien unter src und starte im entpackten Projektordner mit Python 3 den Befehl `python src/build.py`. Der Build erzeugt index.html im Projektordner. Alle benötigten Texturen und Schriften liegen bereits bei.

- app.html und style.css enthalten die Oberfläche.
- data.js enthält den Katalog mit Quellen, Messwerten, Fragen und Erklärungen. In der Quelldatei steht die richtige Antwort zuerst. Die App mischt die Reihenfolge.
- game.js steuert Flug, Kamera, Ziele und Radar. render.js zeichnet die beleuchteten Kugeln und Illustrationen.
- hud.js, lexicon.js und ui.js steuern Anzeigen, Lexikon und Sternkarte.
- ext.js enthält die übernommenen Funktionen des Neon-Sektors.
- maps.json und sky.txt enthalten die vorbereiteten Grafiken. sky.js beschreibt die Berechnung des Sternenhintergrunds.

Für die optionalen Browsertests werden Python, Playwright und Google Chrome benötigt. Im Projektordner startet `python test.py` die Tests und speichert Prüfbilder im Arbeitsverzeichnis.

## Quellen und Darstellung

Die Einträge verlinken auf NASA Science, NASA und JPL. Spielpositionen, Geschwindigkeiten, Orbitbahnen und Größen im Flug sind schematisch. Das Modell von Proxima b ist eine Illustration mit einer Marsoberfläche. M51 und Sagittarius A* sind berechnete Illustrationen.

Planetentexturen nach [Solar System Scope](https://www.solarsystemscope.com/textures/) unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) und NASA. Die Texturen wurden komprimiert, skaliert, auf Kugeln projiziert und beleuchtet. Die Schriftlizenzen von Manrope, Space Grotesk und Orbitron sind in der HTML-Datei enthalten.
