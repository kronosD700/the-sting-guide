# Jewel's Memorial Hotel

**Einbruchsziel Nr. 4** · [Kapitel 2](../chapters.md#kapitel-2) · siehe [Coups](../heists/index.md)

## Coup {#coup}

Mindestanforderung laut Einsatzbesprechung:

| Wert | |
| --- | ---: |
| Benötigte Beute | 1750 $ |
| Benötigtes Gewicht | 5 kg |

### Einstieg

Der Coup beginnt auf der **Rückseite** des Hotels. Es gibt zwei Wege hinein:

| Einstieg | Werkzeug | Weg vom Start |
| --- | --- | --- |
| Linkes Fenster neben der Doppeltür am Haupteingang (Vorderseite) | Keins, steht offen | Im Uhrzeigersinn ums Hotel 28,9 s, gegen den Uhrzeigersinn 45,1 s |
| Tür oder Fenster der Küche (Rückseite, rechts) | Aufbrechen, z. B. mit dem [Brecheisen](../tools.md) | Direkt am Start |

Die Küche liegt direkt neben der Haupttreppe. Von vorne muss man dagegen erst ums Hotel und dann durch die ganze Lobby nach hinten.

### Ebenen

Das Hotel hat **5 Ebenen**, vom Erdgeschoss bis zur Dachterrasse. Die **Haupttreppe** liegt hinten in der Mitte, am Ende der Lobby.

| Ebene | Beute | Sicherheit |
| --- | --- | --- |
| [Erdgeschoss](#erdgeschoss) | 1300 $ / 400 g (Tresor in 002) | Tresor, Wache in der Lobby |
| [1. Obergeschoss](#1-obergeschoss) | bisher 100 $ / 1 kg (Handtasche in 102) | |
| 2. Obergeschoss | | |
| 3. Obergeschoss | | |
| Dachterrasse | | |

Die Türen haben im Spiel keine Nummern. Die Zimmer sind hier deshalb so nummeriert: **erste Ziffer = Stockwerk**, dann links von hinten (Treppe) nach vorne, danach rechts genauso – im Erdgeschoss also 001–007, im 1. Obergeschoss 101–108.

Die Grundrisse sind eigene, schematische Zeichnungen (Haupteingang unten, Rückseite oben, Proportionen geschätzt):

| Symbol | Bedeutung |
| --- | --- |
| Goldener Raum, gelber Kreis mit $ | Beute |
| Beiger Raum | Keine Beute |
| Weißer Raum, ? | Noch nicht untersucht |
| Schwarzes Quadrat | Tresor |
| Roter Streifen | Haupttreppe |
| Grüne Fahne | Start |
| Grüner Pfeil | Einstieg ohne Werkzeug |
| Oranger Pfeil | Einstieg zum Aufbrechen |
| Rote gestrichelte Linie | Wachrunde |
| Schraffiert mit goldenem Rand | Galerie: Luftraum über der Lobby mit Geländer |

Fährt man mit der Maus über einen Raum, zeigt der Grundriss Name und Beute. Die Raumdaten stehen in `docs/data/hotel.json`.

### Erdgeschoss {#erdgeschoss}

![Grundriss Erdgeschoss](../images/hotel-floor-0.svg)

| Nr. | Raum | Lage | Beute |
| --- | --- | --- | --- |
| – | Lobby mit Rezeption | Mitte, vom Haupteingang bis zur Treppe | – |
| 001 | Waschküche | Links ganz hinten | – |
| 002 | Büro | Links hinten | **Tresor**, siehe unten |
| 003 | Lager (Koffer, Kisten) | Links Mitte | – |
| 004 | Zimmer (Bett, Tisch) | Links vorne | – |
| 005 | Küche | Rechts hinten, mit Tür nach draußen | – |
| 006 | Restaurant | Rechts Mitte | – |
| 007 | Bar | Rechts vorne | – |

Inhalt des Tresors im Büro (002):

| Beute | Gewicht | Wert |
| --- | ---: | ---: |
| Geldbündel | 100 g | 200 $ |
| Geldbündel | 100 g | 300 $ |
| Geldbündel | 100 g | 400 $ |
| Geldbündel | 100 g | 400 $ |
| **Summe** | **400 g** | **1300 $** |

Der Tresor reicht also weder für die 1750 $ noch für die 5 kg. Es fehlen noch mindestens **450 $ und 4,6 kg** aus den oberen Ebenen.

**Tresor öffnen:** Mit dem [Handbohrer](../tools.md) geht es, dauert aber recht lange. Er ist leise genug, dass die Wache nichts hört. Die [Bohrmaschine](../tools.md) ist zu laut.

**Wache:** Eine Wache geht immer wieder durch die Lobby, wahrscheinlich kontrolliert sie die Doppeltür am Haupteingang. Ins Büro und die anderen Räume kommt sie nicht.

### 1. Obergeschoss {#1-obergeschoss}

In der Mitte liegt eine **Galerie** mit Geländer, von der man in die Lobby hinunterschaut. Ein Flur führt rundherum.

![Grundriss 1. Obergeschoss](../images/hotel-floor-1.svg)

| Raum | Lage | Beute |
| --- | --- | --- |
| 101 (Doppelzimmer) | Links hinten | ? |
| 102 | Links | Handtasche, 1 kg, 100 $ |
| 103 | Links | – |
| 104 | Links vorne | – |
| 105 | Rechts hinten | ? |
| 106 | Rechts | ? |
| 107 | Rechts | ? |
| 108 | Rechts vorne | ? |
| Bad | Mitte hinten | ? |
| 3 WCs | Mitte | ? |

!!! note "Fehlt noch"
    Obere Ebenen, Sicherheitsanlagen, empfohlenes Team, Werkzeug und Fahrzeug.

← Vorheriger Coup: [3. Zeus Kino](cinema.md) · Nächster Coup: [5. Gewächshaus](greenhouse.md) →
